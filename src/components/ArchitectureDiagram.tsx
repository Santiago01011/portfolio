import React from 'react';
import type { Locale } from '../data/portfolio';

export type DiagramId = 'imed-flow' | 'reviews-flow' | 'composable-arch';

interface ArchitectureDiagramProps {
  diagramId: DiagramId;
  locale: Locale;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  diagramId,
  locale,
}) => {
  if (diagramId === 'imed-flow') {
    const t =
      locale === 'es'
        ? {
            aria: 'Diagrama de arquitectura del motor de autorizacion IMED ADESFA',
            lane1: 'FLUJO DE CONSULTA Y AUTORIZACION',
            cartTitle: 'Carrito / Checkout',
            cartSub: 'Debounce y guarda de carrera',
            midTitle: 'Middleware Integracion',
            midSub: 'Estado JSON compacto',
            midSub2: 'Contador atomico IdMsj',
            gwTitle: 'Gateway IMED',
            gwSub: 'SOAP 1.1 CDATA',
            gwSub2: 'Protocolo ADESFA',
            retryLabel: 'Reintento colision',
            lane2: 'PRECIOS Y CONSUMO AUTORITATIVO',
            browseTag: 'Navegacion',
            browseTitle: 'Consulta no destructiva',
            browseSub: 'Recalculo sobre precio lista',
            burnTag: 'Confirmar orden',
            burnTitle: 'Consumo autoritativo',
            burnSub: 'Auditoria enmascarada',
            rollbackTitle: 'Reversion automatica',
            rollbackSub: 'Ante cancelacion o fallo',
          }
        : {
            aria: 'IMED ADESFA prescription authorization engine architecture diagram',
            lane1: 'CONSULTATION AND PROTOCOL FLOW',
            cartTitle: 'Storefront Cart',
            cartSub: 'Debounce + race guard',
            midTitle: 'Integration Middleware',
            midSub: 'Compact typed basket JSON',
            midSub2: 'Atomic 6-digit IdMsj counter',
            gwTitle: 'IMED Gateway',
            gwSub: 'SOAP 1.1 CDATA',
            gwSub2: 'ADESFA contract',
            retryLabel: 'Collision retry',
            lane2: 'PRICING AND COMMIT BOUNDARY',
            browseTag: 'Browse / Cart',
            browseTitle: 'Non-destructive query',
            browseSub: 'Idempotent list-price calc',
            burnTag: 'Place Order',
            burnTitle: 'Authoritative burn',
            burnSub: 'Masked order audit log',
            rollbackTitle: 'Automated rollback',
            rollbackSub: 'On cancel or payment fail',
          };

    return (
      <svg
        className="arch-svg"
        viewBox="0 0 640 400"
        role="img"
        aria-label={t.aria}
      >
        <defs>
          <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink-muted)" />
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
          </marker>
          <marker id="arrow-cloud" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--cloud)" />
          </marker>
        </defs>

        {/* Top container band */}
        <rect x="20" y="20" width="600" height="168" rx="10" fill="var(--surface)" stroke="var(--line)" />
        <text x="36" y="42" className="svg-lane-label">{t.lane1}</text>

        {/* Node 1: Storefront Cart */}
        <rect x="36" y="60" width="152" height="84" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="112" y="96" textAnchor="middle" className="svg-node-title">{t.cartTitle}</text>
        <text x="112" y="116" textAnchor="middle" className="svg-node-sub">{t.cartSub}</text>

        {/* Arrow 1 -> 2 */}
        <line x1="188" y1="102" x2="220" y2="102" stroke="var(--ink-muted)" strokeWidth="1.5" markerEnd="url(#arrow-muted)" />

        {/* Node 2: Integration Middleware */}
        <rect x="224" y="56" width="188" height="92" rx="8" fill="var(--bg)" stroke="var(--cloud)" strokeWidth="1.5" />
        <text x="318" y="86" textAnchor="middle" className="svg-node-title">{t.midTitle}</text>
        <text x="318" y="106" textAnchor="middle" className="svg-node-sub">{t.midSub}</text>
        <text x="318" y="124" textAnchor="middle" className="svg-node-mono">{t.midSub2}</text>

        {/* Arrow 2 -> 3 */}
        <line x1="412" y1="102" x2="444" y2="102" stroke="var(--cloud)" strokeWidth="1.5" markerEnd="url(#arrow-cloud)" />

        {/* Node 3: IMED Gateway */}
        <rect x="448" y="60" width="156" height="84" rx="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="526" y="90" textAnchor="middle" className="svg-node-title">{t.gwTitle}</text>
        <text x="526" y="110" textAnchor="middle" className="svg-node-mono">{t.gwSub}</text>
        <text x="526" y="128" textAnchor="middle" className="svg-node-sub">{t.gwSub2}</text>

        {/* Retry loop between Middleware & Gateway */}
        <path
          d="M 526 144 L 526 168 L 318 168 L 318 152"
          fill="none"
          stroke="var(--ink-muted)"
          strokeWidth="1.25"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-muted)"
        />
        <rect x="378" y="158" width="96" height="18" rx="4" fill="var(--surface)" />
        <text x="426" y="170" textAnchor="middle" className="svg-edge-label">{t.retryLabel}</text>

        {/* Vertical connector down into Pricing & Commit band */}
        <line x1="318" y1="188" x2="318" y2="212" stroke="var(--ink-muted)" strokeWidth="1.5" markerEnd="url(#arrow-muted)" />

        {/* Bottom container band */}
        <rect x="20" y="216" width="600" height="164" rx="10" fill="var(--surface)" stroke="var(--line)" />
        <text x="36" y="238" className="svg-lane-label">{t.lane2}</text>

        {/* Left sub-card: Non-destructive browse */}
        <rect x="36" y="254" width="176" height="106" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="50" y="276" className="svg-tag-cloud">{t.browseTag}</text>
        <text x="50" y="302" className="svg-node-title">{t.browseTitle}</text>
        <text x="50" y="324" className="svg-node-sub">{t.browseSub}</text>

        {/* Arrow Browse -> Burn */}
        <line x1="212" y1="307" x2="232" y2="307" stroke="var(--ink-muted)" strokeWidth="1.5" markerEnd="url(#arrow-muted)" />

        {/* Middle sub-card: Authoritative Burn */}
        <rect x="236" y="254" width="176" height="106" rx="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="250" y="276" className="svg-tag-accent">{t.burnTag}</text>
        <text x="250" y="302" className="svg-node-title">{t.burnTitle}</text>
        <text x="250" y="324" className="svg-node-sub">{t.burnSub}</text>

        {/* Arrow Burn -> Rollback */}
        <line x1="412" y1="307" x2="432" y2="307" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow-accent)" />

        {/* Right sub-card: Automated Rollback */}
        <rect x="436" y="254" width="168" height="106" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="450" y="300" className="svg-node-title">{t.rollbackTitle}</text>
        <text x="450" y="322" className="svg-node-sub">{t.rollbackSub}</text>
      </svg>
    );
  }

  if (diagramId === 'reviews-flow') {
    const t =
      locale === 'es'
        ? {
            aria: 'Diagrama de arquitectura de la plataforma propia de resenas y fidelidad',
            fastLane: 'LECTURA EN TIENDA (O(1), SIN HTTP REMOTO)',
            pdpTitle: 'Pagina de Producto',
            pdpSub: 'Estrellas e histograma',
            cacheTitle: 'Cache Dedicada + Agregados',
            cacheSub: 'Lectura local O(1)',
            cacheSub2: 'Reconciliacion nocturna',
            writeLane: 'ESCRITURA LOCAL, MODERACION Y SYNC ASINCRONO',
            submitTitle: 'Envio Post-Entrega',
            submitSub: 'Compra verificada + Kits',
            storeTitle: 'Store Local',
            storeSub: 'Custom Object',
            modTitle: 'Consola Moderacion',
            modSub: 'Teclado, deshacer, motivos',
            evictLabel: 'Invalida cache',
            syncTitle: 'Batch Sync Asincrono',
            syncSub: 'Backoff + cuarentena',
            crmTitle: 'Service Cloud + Fidelidad',
            crmSub: 'Reportes y puntos',
          }
        : {
            aria: 'In-house product reviews and loyalty platform architecture diagram',
            fastLane: 'SHOPPER READ PATH (O(1), ZERO REMOTE HTTP)',
            pdpTitle: 'Product Detail Page',
            pdpSub: 'Ratings + histogram',
            cacheTitle: 'Dedicated Cache + Aggregates',
            cacheSub: 'Precomputed O(1) reads',
            cacheSub2: 'Nightly self-heal job',
            writeLane: 'LOCAL PERSISTENCE, MODERATION, AND ASYNC SYNC',
            submitTitle: 'Post-Delivery Submit',
            submitSub: 'Verified buyer + kit gate',
            storeTitle: 'Local Store',
            storeSub: 'Custom Object',
            modTitle: 'Moderation Deck',
            modSub: 'Keyboard, undo, taxonomy',
            evictLabel: 'Cache evict',
            syncTitle: 'Async Batch Sync',
            syncSub: 'Backoff + quarantine',
            crmTitle: 'Service Cloud + Loyalty',
            crmSub: 'CRM analytics & points',
          };

    return (
      <svg
        className="arch-svg"
        viewBox="0 0 640 400"
        role="img"
        aria-label={t.aria}
      >
        <defs>
          <marker id="r-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink-muted)" />
          </marker>
          <marker id="r-arrow-cloud" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--cloud)" />
          </marker>
          <marker id="r-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Top fast-read lane */}
        <rect x="20" y="20" width="600" height="122" rx="10" fill="var(--surface)" stroke="var(--line)" />
        <text x="36" y="42" className="svg-lane-label-cloud">{t.fastLane}</text>

        <rect x="36" y="56" width="206" height="68" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="139" y="86" textAnchor="middle" className="svg-node-title">{t.pdpTitle}</text>
        <text x="139" y="106" textAnchor="middle" className="svg-node-sub">{t.pdpSub}</text>

        <line x1="242" y1="90" x2="292" y2="90" stroke="var(--cloud)" strokeWidth="1.5" markerEnd="url(#r-arrow-cloud)" />

        <rect x="296" y="54" width="308" height="72" rx="8" fill="var(--bg)" stroke="var(--cloud)" strokeWidth="1.5" />
        <text x="450" y="80" textAnchor="middle" className="svg-node-title">{t.cacheTitle}</text>
        <text x="450" y="98" textAnchor="middle" className="svg-node-sub">{t.cacheSub}</text>
        <text x="450" y="115" textAnchor="middle" className="svg-node-mono">{t.cacheSub2}</text>

        {/* Bottom async write & sync lane */}
        <rect x="20" y="168" width="600" height="212" rx="10" fill="var(--surface)" stroke="var(--line)" />
        <text x="36" y="190" className="svg-lane-label">{t.writeLane}</text>

        {/* Row 1 in bottom lane: Submit -> Local Store -> Moderation Deck */}
        <rect x="36" y="206" width="166" height="66" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="119" y="235" textAnchor="middle" className="svg-node-title">{t.submitTitle}</text>
        <text x="119" y="255" textAnchor="middle" className="svg-node-sub">{t.submitSub}</text>

        <line x1="202" y1="239" x2="230" y2="239" stroke="var(--ink-muted)" strokeWidth="1.5" markerEnd="url(#r-arrow-muted)" />

        <rect x="234" y="206" width="144" height="66" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="306" y="235" textAnchor="middle" className="svg-node-title">{t.storeTitle}</text>
        <text x="306" y="255" textAnchor="middle" className="svg-node-mono">{t.storeSub}</text>

        <line x1="378" y1="239" x2="408" y2="239" stroke="var(--ink-muted)" strokeWidth="1.5" markerEnd="url(#r-arrow-muted)" />

        <rect x="412" y="206" width="192" height="66" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="508" y="235" textAnchor="middle" className="svg-node-title">{t.modTitle}</text>
        <text x="508" y="255" textAnchor="middle" className="svg-node-sub">{t.modSub}</text>

        {/* Cache invalidation arrow upward from Moderation Deck to Cache */}
        <line
          x1="508"
          y1="206"
          x2="508"
          y2="132"
          stroke="var(--cloud)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#r-arrow-cloud)"
        />
        <rect x="466" y="146" width="84" height="18" rx="4" fill="var(--bg-soft)" />
        <text x="508" y="158" textAnchor="middle" className="svg-edge-label">{t.evictLabel}</text>

        {/* Row 2 in bottom lane: Local Store -> straight down -> Async Batch Sync -> right -> Service Cloud + Loyalty */}
        <line
          x1="306"
          y1="272"
          x2="306"
          y2="290"
          stroke="var(--ink-muted)"
          strokeWidth="1.5"
          markerEnd="url(#r-arrow-muted)"
        />
        <rect x="218" y="294" width="176" height="68" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
        <text x="306" y="324" textAnchor="middle" className="svg-node-title">{t.syncTitle}</text>
        <text x="306" y="344" textAnchor="middle" className="svg-node-sub">{t.syncSub}</text>

        <line x1="394" y1="328" x2="424" y2="328" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#r-arrow-accent)" />

        <rect x="428" y="294" width="176" height="68" rx="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="516" y="324" textAnchor="middle" className="svg-node-title">{t.crmTitle}</text>
        <text x="516" y="344" textAnchor="middle" className="svg-node-sub">{t.crmSub}</text>
      </svg>
    );
  }

  // composable-arch
  const t =
    locale === 'es'
      ? {
          aria: 'Diagrama de arquitectura del storefront composable multi-marca',
          runtimeLane: 'MANAGED RUNTIME Y CAPA COMPOSABLE',
          feTitle: 'React 19 + React Router 7',
          feSub: 'Loaders y regiones Page Designer',
          apiTitle: 'Proxies SCAPI',
          apiSub: 'Catalogo, locales, carrito',
          backLane: 'PLATAFORMA COMMERCE Y OPERACION',
          bmTitle: 'Business Manager',
          bmSub: 'Catalogos, precios, sucursales',
          omsTitle: 'OMS Multi-Canal',
          omsSub: 'Retiro, QR en mesa, delivery',
          seedLane: 'ENTORNOS REPRODUCIBLES',
          seedTitle: 'Pipeline Automatizado de Seed Hydration',
          seedSub: 'Hidrata locales, catalogos, listas de precios y JSON editorial en sandboxes nuevos',
        }
      : {
          aria: 'Multi-brand composable storefront architecture diagram',
          runtimeLane: 'MANAGED RUNTIME AND COMPOSABLE LAYER',
          feTitle: 'React 19 + React Router 7',
          feSub: 'Route loaders + Page Designer',
          apiTitle: 'SCAPI Proxies',
          apiSub: 'Catalog, stores, basket, checkout',
          backLane: 'COMMERCE BACKPLANE AND FULFILLMENT',
          bmTitle: 'Business Manager',
          bmSub: 'Catalogs, pricebooks, locations',
          omsTitle: 'Multi-Channel OMS',
          omsSub: 'Pickup, table QR, delivery',
          seedLane: 'REPRODUCIBLE ENVIRONMENTS',
          seedTitle: 'Automated Business Manager Seed Pipeline',
          seedSub: 'Hydrates stores, catalogs, pricebooks, and Page Designer JSON into fresh sandboxes',
        };

  return (
    <svg
      className="arch-svg"
      viewBox="0 0 640 400"
      role="img"
      aria-label={t.aria}
    >
      <defs>
        <marker id="c-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink-muted)" />
        </marker>
        <marker id="c-arrow-cloud" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--cloud)" />
        </marker>
        <marker id="c-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Runtime band */}
      <rect x="20" y="20" width="600" height="122" rx="10" fill="var(--surface)" stroke="var(--line)" />
      <text x="36" y="42" className="svg-lane-label-cloud">{t.runtimeLane}</text>

      <rect x="36" y="56" width="268" height="68" rx="8" fill="var(--bg)" stroke="var(--cloud)" strokeWidth="1.5" />
      <text x="170" y="86" textAnchor="middle" className="svg-node-title">{t.feTitle}</text>
      <text x="170" y="106" textAnchor="middle" className="svg-node-sub">{t.feSub}</text>

      <line x1="304" y1="90" x2="352" y2="90" stroke="var(--cloud)" strokeWidth="1.5" markerEnd="url(#c-arrow-cloud)" />

      <rect x="356" y="56" width="248" height="68" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
      <text x="480" y="86" textAnchor="middle" className="svg-node-title">{t.apiTitle}</text>
      <text x="480" y="106" textAnchor="middle" className="svg-node-sub">{t.apiSub}</text>

      {/* Middle Commerce Backplane */}
      <rect x="20" y="160" width="600" height="114" rx="10" fill="var(--surface)" stroke="var(--line)" />
      <text x="36" y="182" className="svg-lane-label">{t.backLane}</text>

      <rect x="36" y="194" width="276" height="64" rx="8" fill="var(--bg)" stroke="var(--line-strong)" />
      <text x="174" y="222" textAnchor="middle" className="svg-node-title">{t.bmTitle}</text>
      <text x="174" y="242" textAnchor="middle" className="svg-node-sub">{t.bmSub}</text>

      <line x1="312" y1="226" x2="342" y2="226" stroke="var(--ink-muted)" strokeWidth="1.5" markerEnd="url(#c-arrow-muted)" />

      <rect x="346" y="194" width="258" height="64" rx="8" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="475" y="222" textAnchor="middle" className="svg-node-title">{t.omsTitle}</text>
      <text x="475" y="242" textAnchor="middle" className="svg-node-sub">{t.omsSub}</text>

      {/* Clean orthogonal connectors from SCAPI to Commerce Backplane (clear of lane label) */}
      <path
        d="M 420 124 L 420 148 L 264 148 L 264 190"
        fill="none"
        stroke="var(--ink-muted)"
        strokeWidth="1.5"
        markerEnd="url(#c-arrow-muted)"
      />
      <line x1="480" y1="124" x2="480" y2="190" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#c-arrow-accent)" />

      {/* Bottom Seeding Pipeline */}
      <rect x="20" y="294" width="600" height="86" rx="10" fill="var(--surface)" stroke="var(--line)" />
      <text x="36" y="316" className="svg-lane-label">{t.seedLane}</text>

      <rect x="36" y="324" width="568" height="44" rx="8" fill="var(--bg)" stroke="var(--line-strong)" strokeDasharray="4 3" />
      <text x="52" y="344" className="svg-node-title-sm">{t.seedTitle}</text>
      <text x="52" y="360" className="svg-node-sub">{t.seedSub}</text>

      {/* Upward seed hydration arrow into Business Manager (clear of lane label) */}
      <line x1="264" y1="324" x2="264" y2="262" stroke="var(--cloud)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#c-arrow-cloud)" />
    </svg>
  );
};
