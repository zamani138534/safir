from rest_framework.routers import SimpleRouter
from .views import CategoryViewSet, ProductViewSet, ProductVariantAdminViewSet, ProductImageAdminViewSet

router = SimpleRouter(trailing_slash=True)
router.register('categories', CategoryViewSet, basename='category')
router.register('variants', ProductVariantAdminViewSet, basename='variant')
router.register('images', ProductImageAdminViewSet, basename='product-image')
router.register('', ProductViewSet, basename='product')

urlpatterns = router.urls
