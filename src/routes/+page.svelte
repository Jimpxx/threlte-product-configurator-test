<script lang="ts">
    import { Canvas } from '@threlte/core';
    import { appState } from '../state/app.svelte';
    import Scene from '$lib/Scene.svelte';

</script>

<main class="flex h-screen flex-col">
    <header class="flex w-full flex-row justify-between items-center gap-6 px-4 py-2">
        <h1 class="text-4xl font-bold">Tire Tags</h1>
        <p class="text-xl">Colors may differ from the actual product</p>
    </header>

    <div class="mx-4 mb-4 flex min-h-0 flex-1 shrink flex-row items-stretch justify-between gap-4 ">
        <div class="relative h-full w-full flex-1 rounded-2xl bg-blue-100">
            <Canvas>
                <Scene />
            </Canvas>
            <div class="absolute top-0 right-0 m-4 flex flex-col gap-3 rounded-md bg-gray-100 p-4">
                <div class="flex flex-col gap-1">
                    <div class="text-lg font-bold">Body</div>
                    <div class="flex flex-row items-center gap-1">
                        {#each appState.bodyColors as color}
                            <button
                                aria-label={`base color ${color}`}
                                class="h-5 w-5 cursor-pointer rounded-full border border-gray-300 shadow-lg"
                                style="background-color: {color}"
                                on:click={() => (appState.bodyColor = color)}
                            ></button>
                        {/each}
                    </div>
                </div>
                <div class="flex flex-col gap-1">
                    <div class="text-lg font-bold">Text</div>
                    <div class="flex flex-row items-center gap-1">
                        {#each appState.textColors as color}
                            <button
                                aria-label={`base color ${color}`}
                                class="h-5 w-5 cursor-pointer rounded-full border border-gray-300 shadow-lg"
                                style="background-color: {color}"
                                on:click={() => (appState.textColor = color)}
                            ></button>
                        {/each}
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
