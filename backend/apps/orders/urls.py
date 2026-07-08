from rest_framework.routers import SimpleRouter
from django.urls import path
from .views import OrderViewSet, AdminDashboardStatsView, OrderItemDesignUploadView

router = SimpleRouter(trailing_slash=True)
router.register('', OrderViewSet, basename='order')

urlpatterns = [
    path('admin/stats/', AdminDashboardStatsView.as_view(), name='admin_dashboard_stats'),
    path('<int:order_id>/items/<int:item_id>/design-file/', OrderItemDesignUploadView.as_view(), name='order_item_design_upload'),
] + router.urls
