from rest_framework import generics, status
from . models import Task
from .serializers import TaskSerializer, RegisterSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User
from rest_framework.permissions import AllowAny

class TaskListCreateView(generics.ListCreateAPIView):
    def get_queryset(self):
        return Task.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    serializer_class = TaskSerializer
    
class UpdateDeleteTaskView(generics.RetrieveUpdateDestroyAPIView):
    def get_queryset(self):
        return Task.objects.filter(user=self.request.user)
    serializer_class = TaskSerializer

@api_view(['DELETE'])
def clear_all_tasks(request):
    Task.objects.filter(user=request.user).delete()
    return Response(status=status.HTTP_204_NO_CONTENT)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer