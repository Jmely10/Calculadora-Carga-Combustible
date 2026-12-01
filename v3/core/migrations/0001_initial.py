import uuid
from django.conf import settings
from django.db import migrations,models
import django.db.models.deletion
def create_pro(apps,schema_editor):
    apps.get_model("auth","Group").objects.get_or_create(name="Pro")
class Migration(migrations.Migration):
    initial=True
    dependencies=[migrations.swappable_dependency(settings.AUTH_USER_MODEL),("auth","0012_alter_user_first_name_max_length")]
    operations=[
      migrations.CreateModel(name="Report",fields=[
        ("id",models.UUIDField(primary_key=True,default=uuid.uuid4,editable=False,serialize=False)),
        ("created_at",models.DateTimeField(auto_now_add=True)),
        ("mode",models.CharField(max_length=5,choices=[("basic","Básico"),("pro","Pro")])),
        ("sector",models.CharField(max_length=500)),("snapshot",models.JSONField()),("markup",models.TextField()),
        ("version",models.CharField(default="3.0-preview",max_length=30)),
        ("owner",models.ForeignKey(on_delete=django.db.models.deletion.PROTECT,related_name="reports",to=settings.AUTH_USER_MODEL))],
        options={"ordering":["-created_at","-id"]}),
      migrations.RunPython(create_pro,migrations.RunPython.noop)]
