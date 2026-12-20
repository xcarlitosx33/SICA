
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.db.models import Q


class Centro_formacion(models.Model):
    nit = models.CharField(
        max_length=50,
        unique=True,
        verbose_name="NIT"
    )
    nombre_centro = models.CharField(max_length=150)
    telefono = models.CharField(max_length=20)
    direccion = models.CharField(max_length=150)
    email = models.EmailField()
    estado = models.BooleanField(default=True)

    class Meta:
        db_table = "ambientes_centro_formacion"
        verbose_name = "Centro de formación"
        verbose_name_plural = "Centros de formación"

    def __str__(self):
        return self.nombre_centro


class Sedes_centro_Formacion(models.Model):
    centro_formacion = models.ForeignKey(
        Centro_formacion,
        on_delete=models.PROTECT
    )
    nombre_sede = models.CharField(max_length=100)
    direccion = models.CharField(max_length=150)

    class Meta:
        db_table = "ambientes_sedes_centro_formacion"
        verbose_name = "Sede"
        verbose_name_plural = "Sedes"

    def __str__(self):
        return self.nombre_sede


class Ambiente_formacion(models.Model):
    sede = models.ForeignKey(
        Sedes_centro_Formacion,
        on_delete=models.PROTECT
    )
    numero_ambiente = models.CharField(max_length=50)
    tipo_ambiente = models.CharField(max_length=100)
    estado = models.BooleanField(default=True)

    capacidad = models.PositiveSmallIntegerField(
        validators=[
            MinValueValidator(1),
            MaxValueValidator(30)
        ],
        verbose_name="Capacidad máxima"
    )

    fecha_creacion = models.DateTimeField(auto_now_add=True)
    fecha_actualizacion = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "ambientes_ambiente_formacion"
        verbose_name = "Ambiente de formación"
        verbose_name_plural = "Ambientes de formación"
        ordering = ["numero_ambiente"]
        constraints = [
            models.UniqueConstraint(
                fields=["sede", "numero_ambiente"],
                name="unique_numero_ambiente_por_sede"
            ),
            models.CheckConstraint(
                condition=Q(capacidad__gte=1) & Q(capacidad__lte=30),
                name="check_capacidad_ambiente_1_30"
            )
        ]

    def __str__(self):
        return f"Ambiente {self.numero_ambiente} - {self.sede.nombre_sede}"
