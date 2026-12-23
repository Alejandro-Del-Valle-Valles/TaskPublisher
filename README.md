# TaskPublisher

> Autora: Lua DeVV

> Versión actual: 1.0.0

TaskPublisher es una interfaz web que facilita la publicación de mensajes de texto enriquecido con temática de tareas en canales de texto de Discord mediante webhooks.
El funcionamiento es similar a la aplicación de consola [DiscordWebhook](https://github.com/Alejandro-Del-Valle-Valles/DiscordWebhook).

## Funcionamiento

Una vez lanzada la aplicación, introduzca la URL de un webhook válido y rellene los campos de las tareas, debe crear al menos una tarea.
`Tírulo`: Título de la tarea.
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

//TODO
- Crear un Dockerfile para poder desplegarlo
- Añadir validaciones
- Mejorar Readme
- Añadir ayudas con Boostrap y mensajes de error mejorados