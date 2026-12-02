from django.urls import path
from .views import AmbienteListCreateView, AmbienteDetailView


urlpatterns = [
    path(
        "ambientes/",
        AmbienteListCreateView.as_view(),
        name="ambientes-lista",
    ),
    path(
        "ambientes/<int:pk>/",
        AmbienteDetailView.as_view(),
        name="ambiente-detalle",
    ),
]