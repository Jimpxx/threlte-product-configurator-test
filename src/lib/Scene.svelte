<script lang="ts">
	import { ContactShadows, Environment, OrbitControls } from '@threlte/extras';
	// import TireTag from './components/models/TireTag.svelte';
	import { appState } from '../state/app.svelte';
	import { T } from '@threlte/core';
	import TireTags from './components/models/TireTags.svelte';
</script>

<T.PerspectiveCamera 
    makeDefault 
    position={[4, 5, 4]} 
    fov={30}
>
    <OrbitControls 
        enableDamping 
        autoRotate 
        autoRotateSpeed={0.3} 
        target.y={-0.5}
        target.x={-0.5}
        target.z={-0.5}
    />
</T.PerspectiveCamera>
<!-- <TireTag /> -->
<TireTags />

<Environment url={appState.background} />

<ContactShadows opacity={0.5} />