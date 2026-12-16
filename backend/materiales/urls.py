from django.urls import path
from . import views

urlpatterns = [
    path('categorias/', views.categorias_view, name='categorias'),
    path('tipos/', views.tipos_objeto_view, name='tipos_objeto'),
    path('elementos/', views.elementos_view, name='elementos'),
    path('elementos/<int:pk>/estado/', views.elemento_estado_view, name='elemento_estado'),
]
