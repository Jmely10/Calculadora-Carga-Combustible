import json
from django.test import TestCase,Client
from django.contrib.auth.models import User,Group
from .models import Report
def payload(mode="basic"):
    return {"mode":mode,"study":{"meta":{"company":"<script>alert(1)</script>","sector":"Bodega","area":"100","criticalZone":"Zona A"},"rows":[{"material":"m0","customName":"","kg":"1000","h":"16.8","peakKg":"40"}],"pointEnabled":True,"smallCompartment":False,"building":{"destination":"bodegas","floors":"1","typeMode":"auto","elements":[{"applicable":"unknown"} for _ in range(9)]}},"substances":[]}
class SecurityTests(TestCase):
    def setUp(self):
        self.a=User.objects.create_user("basic",password="UniqueTestPass1234!")
        self.b=User.objects.create_user("other",password="UniqueTestPass1234!")
        self.client.force_login(self.a)
    def submit(self,data):
        return self.client.post("/api/informes/",json.dumps(data),content_type="application/json")
    def test_anonymous(self):
        self.client.logout()
        self.assertEqual(self.submit(payload()).status_code,401)
        self.assertEqual(self.client.get("/historial/").status_code,302)
    def test_pro_denied(self):
        self.assertEqual(self.submit(payload("pro")).status_code,403)
        self.assertEqual(Report.objects.count(),0)
    def test_owner_and_calculation(self):
        res=self.submit(payload())
        self.assertEqual(res.status_code,201,res.content)
        pk=res.json()["id"]
        report=Report.objects.get(pk=pk)
        self.assertEqual(report.owner,self.a)
        self.assertIn("16.800",report.markup)
        self.assertIn("&lt;script&gt;",report.markup)
        self.assertNotIn("<script>alert(1)</script>",report.markup)
        url=f"/informes/{pk}/"
        self.assertEqual(self.client.get(url).status_code,200)
        self.client.force_login(self.b)
        self.assertEqual(self.client.get(url).status_code,404)
        self.assertNotContains(self.client.get("/historial/"),pk)
    def test_pro_and_downgrade(self):
        g=Group.objects.get(name="Pro");self.a.groups.add(g)
        p=payload("pro")
        p["substances"]=[{"name":"Etanol","classification":"3","kg":"20","un":"1170","hds":"HDS ejemplo","storage":"Sector B"}]
        res=self.submit(p)
        self.assertEqual(res.status_code,201,res.content)
        pk=res.json()["id"]
        self.assertIn("Etanol",Report.objects.get(pk=pk).markup)
        self.a.groups.remove(g)
        self.assertEqual(self.submit(p).status_code,403)
        self.assertEqual(self.client.get(f"/informes/{pk}/").status_code,200)
    def test_validation(self):
        p=payload();p["study"]["rows"][0]["kg"]="-1"
        self.assertEqual(self.submit(p).status_code,400)
        p=payload();p["study"]["meta"]["area"]="0"
        self.assertEqual(self.submit(p).status_code,400)
    def test_csrf(self):
        c=Client(enforce_csrf_checks=True);c.force_login(self.a)
        self.assertEqual(c.post("/api/informes/",json.dumps(payload()),content_type="application/json").status_code,403)
    def test_admin_denied(self):
        self.assertEqual(self.client.get("/admin/").status_code,302)
