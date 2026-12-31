from django.urls import path
from . import views

urlpatterns = [
    path('tasks/', views.TaskListCreateView.as_view()),
    path('tasks/<int:pk>/', views.UpdateDeleteTaskView.as_view()),
    path('tasks/clear/', views.clear_all_tasks)
]