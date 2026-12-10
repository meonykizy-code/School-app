from django.urls import path

from . import views

app_name = 'admission_app'

urlpatterns = [
    path('apply/', views.apply_placeholder, name='apply'),
    path('manage/', views.manage_placeholder, name='manage'),
]
