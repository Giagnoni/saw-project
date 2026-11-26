<script lang="ts">
	import { page } from '$app/state';
</script>

<h1>Questa è la pagina di errore</h1>
<p>{page.status}: {page.error?.message}</p>