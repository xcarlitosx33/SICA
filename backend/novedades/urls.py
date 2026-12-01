from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import NovedadViewSet

router = DefaultRouter()
router.register(r'novedades', NovedadViewSet, basename='novedades')

urlpatterns = [
    path('', include(router.urls)),
]