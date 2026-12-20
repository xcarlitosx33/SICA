from rest_framework import serializers
from .models import Ambiente_formacion


class AmbienteSerializer(serializers.ModelSerializer):

    nombre_sede = serializers.CharField(
        source="sede.nombre_sede",
        read_only=True
    )

    fecha_creacion = serializers.DateTimeField(read_only=True)
    fecha_actualizacion = serializers.DateTimeField(read_only=True)

    class Meta:
        model = Ambiente_formacion
        fields = [
            "id",
            "sede",
            "nombre_sede",
            "numero_ambiente",
            "tipo_ambiente",
            "estado",
            "capacidad",
            "fecha_creacion",
            "fecha_actualizacion",
        ]

        read_only_fields = [
            "id",
            "estado",
            "fecha_creacion",
            "fecha_actualizacion",
        ]

    def validate_numero_ambiente(self, value):
        numero = value.strip()

        if not numero:
            raise serializers.ValidationError(
                "El número del ambiente es obligatorio."
            )

        sede_id = self.initial_data.get(
            "sede",
            self.instance.sede_id if self.instance else None
        )

        if sede_id:
            queryset = Ambiente_formacion.objects.filter(
                sede_id=sede_id,
                numero_ambiente__iexact=numero
            )

            if self.instance:
                queryset = queryset.exclude(pk=self.instance.pk)

            if queryset.exists():
                raise serializers.ValidationError(
                    "Ya existe un ambiente con ese número en esta sede."
                )

        return numero

    def validate_tipo_ambiente(self, value):
        tipo = value.strip()

        if not tipo:
            raise serializers.ValidationError(
                "El tipo de ambiente es obligatorio."
            )

        return tipo

    def validate_capacidad(self, value):
        if not 1 <= value <= 30:
            raise serializers.ValidationError(
                "La capacidad debe estar entre 1 y 30."
            )

        return value