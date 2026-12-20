from django.urls import path

from .views import (
    AmbienteListCreateView,
    AmbienteDetailView,
    AmbienteEstadoView,
)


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
    path(
        "ambientes/<int:pk>/estado/",
        AmbienteEstadoView.as_view(),
        name="ambiente-estado",
    ),
]