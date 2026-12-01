from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProgramacionViewSet

router = DefaultRouter()

router.register(r'programacion', ProgramacionViewSet, basename='programacion')

urlpatterns = [
    path('', include(router.urls)),
]