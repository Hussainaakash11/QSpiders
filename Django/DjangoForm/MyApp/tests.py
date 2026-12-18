from django.test import TestCase
from MyApp.models import LoginModel


class LoginModelFormTests(TestCase):
    def test_login_form_is_rendered(self):
        response = self.client.get('/myapp/login/')

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'name="name"')
        self.assertContains(response, 'name="password"')

    def test_valid_login_form_saves_login_model(self):
        response = self.client.post(
            '/myapp/login/',
            {'name': 'Aakash', 'password': 'secret'},
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(
            LoginModel.objects.filter(
                name='Aakash',
                password='secret',
            ).exists()
        )
