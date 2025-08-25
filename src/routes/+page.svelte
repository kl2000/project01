<script>
  import DataDrivenPerformance from '$lib/components/DataDrivenPerformance.svelte';
  import ProcessSelector from '$lib/components/ProcessSelector.svelte';
</script>

<div class="2xl:px-[100px]">

<section id="data">
  <DataDrivenPerformance />
</section>

<section id="process">
  <div class="mx-auto">
   <ProcessSelector />
  </div>
</section>

</div>
