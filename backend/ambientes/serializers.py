from rest_framework import serializers
from .models import Ambiente_formacion


class AmbienteSerializer(serializers.ModelSerializer):

    nombre_sede = serializers.CharField(
        source="sede.nombre_sede",
        read_only=True
    )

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
        ]

    def validate_numero_ambiente(self, value):
        numero = value.strip()

        if not numero:
            raise serializers.ValidationError(
                "El número del ambiente es obligatorio."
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
        if value <= 0:
            raise serializers.ValidationError(
                "La capacidad debe ser mayor que cero."
            )

        return value