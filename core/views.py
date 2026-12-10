import json

from django.http import HttpResponse
from django.shortcuts import render


def home(request):
    """Public landing page styled after the SchulFlow sample."""
    return render(request, 'core/home.html')


def dashboard(request):
    """Admin dashboard layout styled after the Schoooli sample."""
    return render(request, 'core/dashboard.html')


def toast_ping(request):
    """Demo HTMX endpoint to verify the global top-bar loader and toast system."""
    response = HttpResponse(
        '<span class="badge bg-success-subtle text-success rounded-pill px-3 py-2">'
        '<i class="bi bi-check-circle me-1"></i>HTMX &amp; Toast Connected</span>'
    )
    response['HX-Trigger'] = json.dumps({
        'showToast': {
            'title': 'System Ready',
            'message': 'HTMX global CSRF, top-bar loader, and Bootstrap toast are working!',
            'type': 'success',
        }
    })
    return response
