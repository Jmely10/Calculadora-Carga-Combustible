import json, math, re, subprocess, os, shutil
from collections import defaultdict
from pathlib import Path
from django.contrib import admin
from django.contrib.admin import AdminSite
from django.contrib.auth.admin import UserAdmin, GroupAdmin
from django.contrib.auth.models import User, Group
from django.contrib.auth.decorators import login_required
from django.contrib.auth import views as auth_views
from django.core.paginator import Paginator
from django.core.exceptions import RequestDataTooBig
from django.http import HttpResponse,JsonResponse
from django.middleware.csrf import get_token
from django.shortcuts import render,get_object_or_404
from django.urls import path
from django.utils.html import escape
from django.utils.cache import add_never_cache_headers
from django.views.decorators.http import require_GET,require_POST
from django.utils import timezone
BASE=Path(__file__).resolve().parent
CLASSES={"1","2.1","2.2","2.3","3","4.1","4.2","4.3","5.1","5.2","6.1","6.2","7","8","9"}
class SecurityHeaders:
    def __init__(self,get_response): self.get_response=get_response
    def __call__(self,request):
        response=self.get_response(request)
        response["Content-Security-Policy"]="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'"
        response["Permissions-Policy"]="camera=(), microphone=(), geolocation=()"
        if not request.path.startswith("/static/"): add_never_cache_headers(response)
        return response
class OwnerAdmin(AdminSite):
    site_header="CargaFuego · Administración"
    def has_permission(self,request):
        return request.user.is_active and request.user.is_superuser
site=OwnerAdmin(name="admin")
site.register(User,UserAdmin)
site.register(Group,GroupAdmin)
def pro(user): return user.is_superuser or user.groups.filter(name="Pro").exists()
def error(msg,status=400): return JsonResponse({"error":msg},status=status)
def text(v,limit):
    if not isinstance(v,str) or len(v)>limit or "\x00" in v: raise ValueError()
    return v
def numeric(v,empty=True):
    s=text(v,30).strip()
    if not s and empty:return s
    if not re.fullmatch(r"[0-9]+(?:[.,][0-9]+)?",s):raise ValueError()
    n=float(s.replace(",","."))
    if not math.isfinite(n) or n>1e12:raise ValueError()
    return s
def validate(data):
    if not isinstance(data,dict):raise ValueError()
    study=data["study"]; mode=data["mode"]
    if mode not in ("basic","pro") or not isinstance(study,dict):raise ValueError()
    meta=study["meta"]; rows=study["rows"]; building=study["building"]
    if not isinstance(meta,dict) or not isinstance(rows,list) or not 1<=len(rows)<=500 or not isinstance(building,dict):raise ValueError()
    cleanmeta={k:text(meta.get(k,""),500) for k in ("company","sector","location","responsible","date","criticalZone")}
    cleanmeta["area"]=numeric(meta["area"],False)
    if float(cleanmeta["area"].replace(",","."))<0.000001:raise ValueError()
    cleanrows=[]
    for r in rows:
        if not isinstance(r,dict):raise ValueError()
        material=text(r["material"],20)
        if not re.fullmatch(r"m[0-9]+|custom",material):raise ValueError()
        custom=text(r.get("customName",""),250)
        cleanrows.append({"material":material,"customName":custom,"kg":numeric(r["kg"],False),"h":numeric(r["h"],False),"peakKg":numeric(r.get("peakKg",""))})
    for k in ("pointEnabled","smallCompartment"):
        if type(study[k]) is not bool:raise ValueError()
    cleanb={k:text(building.get(k,""),400) for k in ("destination","system","typeMode","manualType","justification")}
    for k in ("floors","builtArea","occupants"):cleanb[k]=numeric(building.get(k,""))
    if cleanb["typeMode"] not in ("auto","manual") or cleanb["manualType"] not in ("","a","b","c","d"):raise ValueError()
    elements=building["elements"]
    if not isinstance(elements,list) or len(elements)!=9:raise ValueError()
    cleanb["elements"]=[]
    for el in elements:
        if not isinstance(el,dict):raise ValueError()
        app=text(el["applicable"],10); rating=text(el.get("rating",""),5)
        if app not in ("yes","no","unknown") or rating not in ("","15","30","60","90","120","150","180","240"):raise ValueError()
        cleanb["elements"].append({"applicable":app,"rating":rating,"material":text(el.get("material",""),250),"evidence":text(el.get("evidence",""),350)})
    substances=data.get("substances",[])
    if not isinstance(substances,list) or len(substances)>200 or (mode=="basic" and substances):raise ValueError()
    cleanhaz=[]
    for row in substances:
        if not isinstance(row,dict):raise ValueError()
        item={k:text(row.get(k,""),250).strip() for k in ("name","un","classification","hds","storage")}
        item["kg"]=numeric(row["kg"],False)
        if not item["name"] or item["classification"] not in CLASSES or float(item["kg"].replace(",","."))<=0:raise ValueError()
        if item["un"] and not re.fullmatch(r"[0-9]{4}",item["un"]):raise ValueError()
        cleanhaz.append(item)
    return {"mode":mode,"study":{"meta":cleanmeta,"rows":cleanrows,"building":cleanb,"pointEnabled":study["pointEnabled"],"smallCompartment":study["smallCompartment"]},"substances":cleanhaz}
def hazards_markup(items):
    totals=defaultdict(float)
    rows=[]
    for s in items:
        totals[s["classification"]]+=float(s["kg"].replace(",","."))
        note=[]
        if not s["hds"]:note.append("HDS pendiente")
        if not s["un"]:note.append("ONU no informado; verificar aplicabilidad")
        if not s["storage"]:note.append("Sector no informado")
        if s["classification"] in ("1","6.2","7"):note.append("Verificar exclusión y normativa específica (art. 3)")
        rows.append("<tr>"+"".join("<td>"+str(escape(x))+"</td>" for x in [s["name"],s["un"] or "—",s["classification"],s["kg"],s["hds"] or "—",s["storage"] or "—","; ".join(note) or "Datos declarados"])+"</tr>")
    summary="; ".join(f"Clase {k}: {v:,.3f} kg" for k,v in sorted(totals.items())) or "Sin sustancias registradas; no acredita ausencia."
    return """<h2>8. Inventario de sustancias peligrosas · DS 43 (MINSAL)</h2>
    <p>Clasificación declarada según NCh382:2013, art. 2. Verificar ámbito y exclusiones del art. 3, cantidades, tipo de instalación, segregación, HDS, señalización y autorización sanitaria aplicable. Las cantidades no se incorporan automáticamente al cálculo térmico.</p>
    <table class="r-table"><thead><tr><th>Sustancia</th><th>ONU</th><th>Clase/div.</th><th>kg netos</th><th>HDS</th><th>Almacenamiento</th><th>Revisión</th></tr></thead><tbody>"""+ "".join(rows)+"</tbody></table><p>"+str(escape(summary))+"""</p><p><strong>Alcance:</strong> no calcula límites de almacenamiento, compatibilidad química, distancias ni cumplimiento global. Verificación profesional obligatoria. Fuente: <a href="https://www.bcn.cl/leychile/navegar?idNorma=1088802">DS 43 · LeyChile</a>.</p>"""
@login_required
@require_GET
def calculator(request):
    return HttpResponse((BASE/"calculator.html").read_text(encoding="utf-8").replace("__CSRF__",get_token(request)))
@require_GET
def me(request):
    if not request.user.is_authenticated:return error("Inicia sesión.",401)
    return JsonResponse({"username":request.user.get_username(),"pro":pro(request.user),"admin":request.user.is_superuser})
@require_POST
def create_report(request):
    if not request.user.is_authenticated:return error("Inicia sesión.",401)
    if request.content_type!="application/json":return error("Formato JSON requerido.",415)
    try:
        if len(request.body)>1000000:return error("Solicitud demasiado grande.",413)
        data=json.loads(request.body,parse_constant=lambda s: (_ for _ in ()).throw(ValueError()))
        if isinstance(data,dict) and data.get("mode")=="pro" and not pro(request.user):return error("Privilegio Pro requerido.",403)
        clean=validate(data)
    except RequestDataTooBig:return error("Solicitud demasiado grande.",413)
    except (ValueError,TypeError,KeyError,AttributeError,RecursionError):return error("Datos inválidos: verifica superficie, masas, valores y campos de sustancias.")
    try:
        node=shutil.which("node")
        if not node: raise FileNotFoundError("Node.js no está en PATH")
        child_env={k:v for k,v in os.environ.items() if k.upper() in {"PATH","SYSTEMROOT","WINDIR","PATHEXT","TEMP","TMP","LANG","LC_ALL"}}
        child_env["TZ"]="America/Santiago"
        result=subprocess.run([node,str(BASE/"engine.cjs")],input=json.dumps(clean),encoding="utf-8",capture_output=True,timeout=5,check=True,env=child_env)
        calc=json.loads(result.stdout)
    except subprocess.CalledProcessError:return error("No se pudo calcular. Completa el inventario y superficie.")
    except (OSError,subprocess.TimeoutExpired,ValueError):return error("Motor de cálculo no disponible.",503)
    markup=calc["html"]+(hazards_markup(clean["substances"]) if clean["mode"]=="pro" else "")
    report=Report.objects.create(owner=request.user,mode=clean["mode"],sector=calc["sector"],snapshot=clean,markup=markup)
    return JsonResponse({"id":str(report.id)},status=201)
@login_required
@require_GET
def history(request):
    page=Paginator(Report.objects.filter(owner=request.user).defer("snapshot","markup"),25).get_page(request.GET.get("page"))
    return render(request,"history.html",{"page":page})
@login_required
@require_GET
def report_detail(request,pk):
    report=get_object_or_404(Report,pk=pk,owner=request.user)
    # A Pro report legitimately generated remains readable after downgrade.
    title=str(escape(report.sector)); mode=report.get_mode_display()
    meta=f"<p>Folio: {report.id} · {mode} · {timezone.localtime(report.created_at).strftime('%Y-%m-%d %H:%M')} · versión {report.version}</p>"
    return HttpResponse('<!doctype html><html lang="es-CL"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>'+title+'</title><link rel="stylesheet" href="/static/core/calculator.css"><body><nav class="account-nav report-actions"><a href="/historial/">Mis informes</a><a href="/">Nuevo cálculo</a><button id="printReport" class="btn">Imprimir / guardar PDF</button></nav><article class="report-sheet">'+meta+report.markup+'</article><script src="/static/core/print.js" defer></script></body></html>')
from .models import Report
urlpatterns=[path("",calculator),path("login/",auth_views.LoginView.as_view(template_name="login.html"),name="login"),path("logout/",auth_views.LogoutView.as_view()),path("password/",auth_views.PasswordChangeView.as_view(template_name="password.html",success_url="/")),path("admin/",site.urls),path("api/me/",me),path("api/informes/",create_report),path("historial/",history),path("informes/<uuid:pk>/",report_detail)]
