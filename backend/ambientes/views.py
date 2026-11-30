from rest_framework import generics
from .models import Ambiente_formacion
from .serializers import AmbienteSerializer


class AmbienteListCreateView(generics.ListCreateAPIView):
    queryset = Ambiente_formacion.objects.select_related("sede").all()
    serializer_class = AmbienteSerializer


class AmbienteDetailView(generics.RetrieveUpdateAPIView):
    queryset = Ambiente_formacion.objects.select_related("sede").all()
    serializer_class = AmbienteSerializer