from rest_framework.permissions import BasePermission, SAFE_METHODS


class AmbientePermission(BasePermission):
    """
    Permisos de acceso al módulo de Ambientes.
    """

    def has_permission(self, request, view):

        user = request.user

        if not user or not user.is_authenticated:
            return False

        rol = getattr(user, "rol", None)

        if rol is None or not rol.estado:
            return False

        if rol.nombre == "COORDINACIÓN ACADÉMICA":
            return True

        if rol.nombre in [
            "INSTRUCTOR",
            "DIRECTOR DE CENTRO",
        ]:
            return request.method in SAFE_METHODS

        return False


class SoloCoordinacionAcademica(BasePermission):
    """
    Permite activar y desactivar ambientes
    exclusivamente a Coordinación Académica.
    """

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        rol = getattr(user, "rol", None)

        return (
            rol is not None
            and rol.estado
            and rol.nombre == "COORDINACIÓN ACADÉMICA"
        )