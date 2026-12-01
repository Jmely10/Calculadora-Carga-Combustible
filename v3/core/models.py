import uuid
from django.conf import settings
from django.db import models
class Report(models.Model):
    id=models.UUIDField(primary_key=True,default=uuid.uuid4,editable=False)
    owner=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT,related_name="reports")
    created_at=models.DateTimeField(auto_now_add=True)
    mode=models.CharField(max_length=5,choices=[("basic","Básico"),("pro","Pro")])
    sector=models.CharField(max_length=500)
    snapshot=models.JSONField()
    markup=models.TextField()
    version=models.CharField(max_length=30,default="3.0-preview")
    class Meta:
        ordering=["-created_at","-id"]
