from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Programacion
from .serializers import ProgramacionSerializer

class ProgramacionViewSet(viewsets.ModelViewSet):

    queryset = Programacion.objects.all()

    serializer_class = ProgramacionSerializer

   
    @action(detail=False, methods=['get'])
    def por_ambiente(self, request):
        ambiente_id = request.query_params.get('ambiente_id')
        if not ambiente_id:
            return Response({"error": "Debes enviar el ambiente_id"}, status=400)
        
        programaciones = self.queryset.filter(ambiente_id=ambiente_id)
        serializer = self.get_serializer(programaciones, many=True)
        return Response(serializer.data)

