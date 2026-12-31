from rest_framework import generics, status
from . models import Task
from .serializers import TaskSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response

class TaskListCreateView(generics.ListCreateAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    
class UpdateDeleteTaskView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

@api_view(['DELETE'])
def clear_all_tasks(request):
    Task.objects.all().delete()
    return Response(status=status.HTTP_204_NO_CONTENT)