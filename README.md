# TaskPublisher

> Autora: Lua DeVV

> Versión actual: 1.1.1

TaskPublisher es una interfaz web que facilita la publicación de mensajes de texto enriquecido con temática de tareas en canales de texto de Discord mediante webhooks.
El funcionamiento es similar a la aplicación de consola [DiscordWebhook](https://github.com/Alejandro-Del-Valle-Valles/DiscordWebhook).

## Docker

Construir la ISO:
```bash
docker build -t task-publisher:latest .
```

Ejecutar el contenedor:
```bash
docker run -d \
  --name task-publisher \
  -p 8080:8080 \
  --restart unless-stopped \
  task-publisher:latest
```

Esto hará fucnionar la aplicación en el puerto 8080 de localhost.

## Funcionamiento

Una vez lanzada la aplicación, introduzca la URL de un webhook válido y rellene los campos de las tareas, debe crear al menos una tarea.
`Título`: Título de la tarea.
`Descripción`: Descripción de la tarea.
`Asignatura`: Asignatura a la que pertenece la tarea.
`Fecha de entrega`: Plazo máximo para realizar la entrega. Día y hora.
`URL de la tarea`: URL directa a la entrega y descripción de la tarea.
`Color`: Color de resalto que tendrá la arjeta.

Puede añadir hasta 10 tareas. Se le informará si ocurre algún error durante el envio o si el webhook no es válido.

## Herramientas & Lengaujes Utilizados

- .NET 10 (C#)
- Bootstrap 5.3.9
- HTML5
- JS
- Docker