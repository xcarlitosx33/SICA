import django.utils.timezone
from django.db import migrations, models


def completar_fechas_auditoria(apps, schema_editor):
    Ambiente = apps.get_model("ambientes", "Ambiente_formacion")
    ahora = django.utils.timezone.now()

    Ambiente.objects.filter(
        fecha_creacion__isnull=True
    ).update(fecha_creacion=ahora)

    Ambiente.objects.filter(
        fecha_actualizacion__isnull=True
    ).update(fecha_actualizacion=ahora)


class Migration(migrations.Migration):

    dependencies = [
        ("ambientes", "0001_initial"),
    ]

    operations = [
        migrations.AddField(
            model_name="ambiente_formacion",
            name="fecha_creacion",
            field=models.DateTimeField(null=True, blank=True),
        ),
        migrations.AddField(
            model_name="ambiente_formacion",
            name="fecha_actualizacion",
            field=models.DateTimeField(null=True, blank=True),
        ),
        migrations.RunPython(
            completar_fechas_auditoria,
            migrations.RunPython.noop,
        ),
            ]