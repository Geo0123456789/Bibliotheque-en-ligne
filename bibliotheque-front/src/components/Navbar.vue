<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container-fluid">
      <router-link to="/" class="navbar-brand">Bibliothèque</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><router-link to="/books" class="nav-link">Livres</router-link></li>
          <li class="nav-item"><router-link to="/borrowings" class="nav-link">Mes emprunts</router-link></li>
          <li class="nav-item"><router-link to="/profile" class="nav-link">Profil</router-link></li>
          <li class="nav-item"><router-link to="/admin" class="nav-link">Admin</router-link></li>
        </ul>
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><router-link to="/login" class="nav-link">Connexion</router-link></li>
          <li class="nav-item"><router-link to="/register" class="nav-link">Inscription</router-link></li>
        </ul>
      </div>
    </div>
  </nav>
</template>
