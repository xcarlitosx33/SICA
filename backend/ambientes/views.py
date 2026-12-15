from django.utils import timezone
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Ambiente_formacion
from .serializers import AmbienteSerializer
from .permissions import (
    AmbientePermission,
    SoloCoordinacionAcademica,
)

from programacion.models import Programacion


class AmbienteListCreateView(generics.ListCreateAPIView):
    queryset = Ambiente_formacion.objects.select_related("sede").all()
    serializer_class = AmbienteSerializer
    permission_classes = [IsAuthenticated, AmbientePermission]


class AmbienteDetailView(generics.RetrieveUpdateAPIView):
    queryset = Ambiente_formacion.objects.select_related("sede").all()
    serializer_class = AmbienteSerializer
    permission_classes = [IsAuthenticated, AmbientePermission]


class AmbienteEstadoView(APIView):
    permission_classes = [
        IsAuthenticated,
        SoloCoordinacionAcademica,
    ]

    def patch(self, request, pk):
        ambiente = get_object_or_404(Ambiente_formacion, pk=pk)

        estado = request.data.get("estado")

        if not isinstance(estado, bool):
            return Response(
                {"error": "El estado debe ser verdadero o falso."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if ambiente.estado == estado:
            return Response(
                {
                    "mensaje": "El ambiente ya tiene ese estado.",
                    "estado": ambiente.estado,
                },
                status=status.HTTP_200_OK,
            )

        if not estado:
            hoy = timezone.localdate()

            programacion_actual = Programacion.objects.filter(
                ambiente=ambiente,
                trimestre__fecha_inicio__lte=hoy,
                trimestre__fecha_fin__gte=hoy,
            ).exists()

            if programacion_actual:
                return Response(
                    {
                        "error": (
                            "No se puede desactivar el ambiente porque "
                            "tiene programaciones del trimestre actual."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

        ambiente.estado = estado
        ambiente.save(update_fields=["estado", "fecha_actualizacion"])

        return Response(
            {
                "mensaje": (
                    "Ambiente activado."
                    if estado
                    else "Ambiente desactivado."
                ),
                "estado": ambiente.estado,
            },
            status=status.HTTP_200_OK,
        )