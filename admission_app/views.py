from django.shortcuts import render


def apply_placeholder(request):
    """Placeholder for Unit 3 Multi-Step Admission Form."""
    return render(request, 'admission_app/apply_placeholder.html')


def manage_placeholder(request):
    """Placeholder for Unit 4 Admissions Dashboard & Live Table."""
    return render(request, 'admission_app/manage_placeholder.html')
