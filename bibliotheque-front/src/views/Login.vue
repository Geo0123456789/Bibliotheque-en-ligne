<template>
  <div class="col-md-4 offset-md-4">
    <h2>Connexion</h2>
    <form @submit.prevent="login">
      <div class="mb-3">
        <label>Email</label>
        <input v-model="email" type="email" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Mot de passe</label>
        <input v-model="password" type="password" class="form-control" required />
      </div>
      <button class="btn btn-primary" type="submit">Se connecter</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return { email: '', password: '' }
  },
  methods: {
    login() {
      alert(`Connexion avec ${this.email}`)
    }
  }
}
</script>
