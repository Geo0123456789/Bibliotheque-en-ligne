<template>
  <div>
    <h2>{{ book.title }}</h2>
    <p>Auteur : {{ book.author }}</p>
    <p>Description : {{ book.description }}</p>
    <button class="btn btn-success" @click="borrow">Emprunter</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      book: {
        id: 1,
        title: '1984',
        author: 'George Orwell',
        description: 'Un roman dystopique puissant.'
      }
    }
  },
  methods: {
    borrow() {
      alert('Emprunt effectué !')
    }
  }
}
</script>
