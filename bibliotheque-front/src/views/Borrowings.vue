<template>
  <div>
    <h2>Mes emprunts</h2>
    <ul class="list-group">
      <li class="list-group-item" v-for="borrow in borrowings" :key="borrow.id">
        {{ borrow.bookTitle }} - Emprunté le {{ borrow.date }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      borrowings: [
        { id: 1, bookTitle: '1984', date: '2025-07-25' },
        { id: 2, bookTitle: 'Le Petit Prince', date: '2025-08-01' }
      ]
    }
  }
}
</script>
