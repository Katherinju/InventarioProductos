# 📦 Inventory Products System

Sistema integral de gestión de inventario diseñado bajo una arquitectura de **Microservicios**. Este proyecto demuestra la implementación de un **API Gateway**, comunicación asíncrona mediante el protocolo **TCP**, y un frontend reactivo moderno.

---

## 🏗️ Arquitectura del Sistema

El sistema se basa en la separación de responsabilidades para garantizar escalabilidad y mantenimiento:

* **API Gateway (NestJS):** Punto de entrada único. Gestiona la validación de datos (`class-validator`), centraliza la documentación y redirige las peticiones a los servicios internos.
* **Products Microservice (NestJS):** Microservicio encargado de la lógica de negocio y persistencia de datos utilizando **TypeORM**.
* **PostgreSQL:** Base de datos relacional para el almacenamiento de productos.
* **Frontend (Angular 18):** Cliente web desarrollado con **Standalone Components** y consumo de servicios mediante RxJS.



---

## 🛠️ Stack Tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Backend** | Node.js, NestJS, TypeORM |
| **Microservicios** | TCP Transport, @nestjs/microservices |
| **Base de Datos** | PostgreSQL |
| **Frontend** | Angular 18, RxJS, Reactive Forms |
| **Documentación** | Swagger (OpenAPI) |

---

## 📂 Estructura del Proyecto

```bash
InventarioProductos/
├── backend/
│   ├── api-gateway/            
│   └── products-microservice/   
├── frontend/
│   └── inventory-app/           
└── README.md

# 🚀 Instalación y Configuración

## 1. Requisitos Previos
Asegúrate de tener instalado lo siguiente en tu entorno local:
* **Node.js**: v18.0.0 o superior.
* **PostgreSQL**: Corriendo localmente.
* **Angular CLI**: `npm install -g @angular/cli`

---

## 2. Base de Datos
Crea la base de datos necesaria ejecutando el siguiente comando en tu terminal de PostgreSQL:

```sql
CREATE DATABASE inventory;

## 3. Ejecución de los Servicios

> [!IMPORTANT]
> Sigue este orden exacto para asegurar que la comunicación **TCP** se establezca correctamente entre los componentes.

### Paso 1: Microservicio de Productos
```bash
cd backend/products-microservice
npm install
npm run start

### Paso 2: API Gateway
```bash
cd backend/api-gateway
npm install
npm run start:dev

### Paso 3: Frontend (Angular)
```bash
cd frontend/inventory-app
npm install
ng serve

## 📖 Documentación de la API

Una vez que el Gateway esté en ejecución, puedes interactuar con la API a través de la interfaz de Swagger:

🔗 **Swagger UI:** [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

### Endpoints Disponibles

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/products` | Recupera la lista completa de productos. |
| `POST` | `/products` | Registra un producto (Valida `name`, `price` y `stock`). |
| `DELETE` | `/products/:id` | Elimina un registro de forma permanente. |

## ✅ Funcionalidades Clave

* **Arquitectura de Microservicios:** Comunicación desacoplada mediante protocolo **TCP**.
* **Validación Robusta:** Uso de **DTOs** y `ValidationPipe` para garantizar la integridad de los datos.
* **Frontend Moderno:** Implementación de componentes **Standalone** y formularios reactivos en **Angular 18**.
* **Documentación Automática:** Contrato de API generado dinámicamente con **Swagger**.
* **Interfaz Limpia:** Diseño responsive utilizando **CSS puro**.

---

## 👤 Autor

Desarrollado con dedicación por **Katherin Cruz**.