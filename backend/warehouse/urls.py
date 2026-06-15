from django.urls import path
from . import views

urlpatterns = [
    path('captcha/', views.get_captcha, name='captcha'),
    path('rsa-key/', views.get_public_key, name='rsa_key'),
    path('login/', views.user_login, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('', views.dashboard, name='index'),
    path('menu/dashboard/', views.dashboard, name='dashboard'),
    path('menu/<str:page_name>/', views.menu_page, name='menu_page'),
]
