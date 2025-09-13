<template>
  <div class="col-md-4 offset-md-4">
    <h2>Inscription</h2>
    <form @submit.prevent="register">
      <div class="mb-3">
        <label>Nom</label>
        <input v-model="name" type="text" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Email</label>
        <input v-model="email" type="email" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Mot de passe</label>
        <input v-model="password" type="password" class="form-control" required />
      </div>
      <button class="btn btn-success" type="submit">S'inscrire</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return { name: '', email: '', password: '' }
  },
  methods: {
    register() {
      alert(`Inscription de ${this.name}`)
    }
  }
}
</script>
