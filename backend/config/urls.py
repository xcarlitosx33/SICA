
"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views.
"""
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),

    # Usuarios
    path("api/", include("usuarios.urls")),

    # Ambientes
    path("api/", include("ambientes.urls")),

    # Materiales
    path("api/materiales/", include("materiales.urls")),

    # Movimientos
    path("", include("movimientos.urls")),
]

"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views.
"""
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),

    # Usuarios
    path("api/", include("usuarios.urls")),

    # Ambientes
    path("api/", include("ambientes.urls")),

    # Materiales
    path("api/materiales/", include("materiales.urls")),

    # Movimientos
    path("", include("movimientos.urls")),
]
