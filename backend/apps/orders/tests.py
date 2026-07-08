from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase
from .models import Order, OrderItem
from apps.products.models import Category, Product
from django.contrib.auth import get_user_model


class FileValidationTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(username='user', password='12345678')
        self.category = Category.objects.create(name='Test Category', slug='test-category')
        self.product = Product.objects.create(
            category=self.category,
            name='Test Product',
            slug='test-product',
            base_price=1000,
        )
        self.order = Order.objects.create(
            user=self.user,
            full_name='Test User',
            phone_number='09120000000',
            address='Test address',
            city='Tehran',
        )

    def test_order_item_design_file_validation(self):
        item = OrderItem(order=self.order, product=self.product, product_name=self.product.name, unit_price=1000, quantity=1)
        valid_file = SimpleUploadedFile('design.pdf', b'%PDF-1.4', content_type='application/pdf')
        item.design_file = valid_file
        item.full_clean()

        invalid_file = SimpleUploadedFile('design.exe', b'not-a-pdf', content_type='application/octet-stream')
        item.design_file = invalid_file
        with self.assertRaises(Exception):
            item.full_clean()
