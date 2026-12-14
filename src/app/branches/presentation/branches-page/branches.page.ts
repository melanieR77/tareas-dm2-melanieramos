import { Component, OnInit, ViewChild } from '@angular/core';
import { GoogleMap, MapCircle, MapInfoWindow, MapMarker } from '@angular/google-maps';
import { IonContent, IonIcon, IonSpinner, ToastController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locate, locationSharp, navigateOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';

import { Branch } from '../../domain/branch.model';
import { distanceKm, formatDistance } from '../../domain/distance';
import { GetBranchesUseCase } from '../../domain/get-branches.usecase';
import { GetCurrentLocationUseCase } from '../../domain/get-current-location.usecase';
import { GetHeaderDataUseCase, HeaderData } from '../../domain/get-header-data.usecase';
import { GoogleMapsLoader } from '../../../shared/infrastructure/google-maps-loader.service';

interface BranchView extends Branch {
  position: google.maps.LatLngLiteral;
  distance?: string;
}

// Tegucigalpa (por defecto, mientras se obtiene el GPS)
const DEFAULT_CENTER: google.maps.LatLngLiteral = { lat: 14.0818, lng: -87.2068 };

@Component({
  selector: 'app-branches',
  standalone: true,
  imports: [IonContent, IonIcon, IonSpinner, GoogleMap, MapMarker, MapCircle, MapInfoWindow],
  template: `
    <ion-content [scrollY]="false" [fullscreen]="true">
      <div class="screen">
        <!-- MAPA -->
        @if (mapsReady) {
          <google-map class="map" height="100%" width="100%" [center]="center" [zoom]="zoom" [options]="options">
            @if (me) {
              <map-circle [center]="me" [radius]="radius" [options]="circleOptions"></map-circle>
              <map-marker [position]="me" [options]="meMarkerOptions" title="Mi ubicación"></map-marker>
            }
            @for (b of branches; track b.id) {
              <map-marker #marker="mapMarker" [position]="b.position" [title]="b.name" (mapClick)="onBranchClick(marker, b)"></map-marker>
            }
            <map-info-window>
              <strong>{{ selected?.name }}</strong><br />{{ selected?.city }}
            </map-info-window>
          </google-map>
        }

        <!-- BARRA SUPERIOR -->
        <div class="topbar">
          <div class="balance">
            @if (header) { <sup>{{ header.currency }}</sup><b>{{ money(header.balance) }}</b> }
          </div>
          @if (header?.imageProfile) {
            <img class="avatar" [src]="header?.imageProfile" alt="Perfil" />
          } @else {
            <div class="avatar initials">{{ initial }}</div>
          }
        </div>

        <!-- BOTÓN: CENTRAR EN MI UBICACIÓN -->
        <button class="fab" type="button" (click)="centerOnMe()" aria-label="Mi ubicación">
          <ion-icon name="locate"></ion-icon>
        </button>

        <!-- PANEL INFERIOR: SUCURSALES CERCANAS -->
        <div class="sheet">
          <div class="grip"></div>
          <h4>Sucursales cercanas</h4>
          @if (locationError) { <p class="warn">{{ locationError }}</p> }
          @for (b of nearest; track b.id) {
            <div class="row" (click)="focus(b)">
              <ion-icon name="location-sharp"></ion-icon>
              <div class="info"><strong>{{ b.name }}</strong><small>{{ b.city }}</small></div>
              @if (b.distance) { <span class="dist">{{ b.distance }}</span> }
            </div>
          } @empty {
            @if (!loading) { <p class="muted">No hay sucursales para mostrar</p> }
          }
        </div>

        <!-- FEEDBACK DE CARGA -->
        @if (loading) {
          <div class="loading">
            <ion-spinner name="crescent"></ion-spinner>
            <span>Cargando mapa y obteniendo tu ubicación…</span>
          </div>
        }
      </div>
    </ion-content>
  `,
  styles: [`
    .screen { position: relative; height: 100%; width: 100%; overflow: hidden; background: #eef0f3; }
    .map { position: absolute; inset: 0; display: block; }
    .topbar { position: absolute; top: 0; left: 0; right: 0; z-index: 3; display: flex; justify-content: space-between;
      align-items: center; padding: calc(env(safe-area-inset-top, 0px) + 12px) 18px 12px;
      background: linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,0)); }
    .balance { font-size: 24px; color: #222; } .balance sup { color: #3fa34d; font-size: 12px; margin-right: 3px; }
    .avatar { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; background: #26284a; }
    .avatar.initials { display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; }
    .fab { position: absolute; right: 16px; bottom: 210px; z-index: 3; width: 46px; height: 46px; border-radius: 50%;
      border: none; background: #fff; color: #3fa34d; box-shadow: 0 2px 8px rgba(0,0,0,.25); font-size: 24px;
      display: flex; align-items: center; justify-content: center; }
    .sheet { position: absolute; left: 12px; right: 12px; bottom: 12px; z-index: 3; background: #fff;
      border-radius: 18px; padding: 8px 16px 12px; box-shadow: 0 -2px 14px rgba(0,0,0,.18); max-height: 38%; overflow-y: auto; }
    .grip { width: 56px; height: 4px; background: #cfd3da; border-radius: 3px; margin: 2px auto 8px; }
    .sheet h4 { margin: 0 0 6px; text-align: center; color: #3fa34d; font-weight: 700; letter-spacing: .5px; }
    .row { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid #f0f0f0; }
    .row ion-icon { color: #e0483c; font-size: 22px; }
    .info { flex: 1; display: flex; flex-direction: column; } .info small { color: #8b8b8b; }
    .dist { color: #3fa34d; font-weight: 600; font-size: 13px; }
    .warn { color: #c5192d; font-size: 13px; margin: 2px 0 6px; text-align: center; }
    .muted { color: #8b8b8b; text-align: center; }
    .loading { position: absolute; inset: 0; z-index: 10; display: flex; flex-direction: column; align-items: center;
      justify-content: center; gap: 12px; background: rgba(255,255,255,.88); color: #444; text-align: center; padding: 24px; }
  `]
})
export class BranchesPage implements OnInit {
  @ViewChild(GoogleMap) map?: GoogleMap;
  @ViewChild(MapInfoWindow) infoWindow?: MapInfoWindow;

  mapsReady = false;
  loading = true;
  locationError = '';

  center: google.maps.LatLngLiteral = DEFAULT_CENTER;
  zoom = 15;
  me: google.maps.LatLngLiteral | null = null;
  radius = 40;

  options: google.maps.MapOptions = {};
  circleOptions: google.maps.CircleOptions = {};
  meMarkerOptions: google.maps.MarkerOptions = {};

  branches: BranchView[] = [];
  nearest: BranchView[] = [];
  selected?: BranchView;
  header: HeaderData | null = null;

  constructor(
    private mapsLoader: GoogleMapsLoader,
    private getBranches: GetBranchesUseCase,
    private getLocation: GetCurrentLocationUseCase,
    private getHeader: GetHeaderDataUseCase,
    private toast: ToastController
  ) {
    addIcons({ locate, locationSharp, navigateOutline });
  }

  get initial(): string {
    return ((this.header?.name ?? '?')[0] ?? '?').toUpperCase();
  }

  async ngOnInit() {
    // Si ya había una posición (volvimos a esta pestaña), se usa de inmediato
    const cached = this.getLocation.last();
    if (cached) this.applyPosition(cached);

    await Promise.allSettled([this.initMap(), this.loadBranches(), this.loadHeader(), this.locate()]);
    this.loading = false;
  }

  /** Ionic mantiene la página viva al cambiar de tab: solo se ajusta el tamaño del mapa */
  ionViewDidEnter() {
    const gm = this.map?.googleMap;
    if (gm) google.maps.event.trigger(gm, 'resize');
  }

  private async initMap() {
    try {
      await this.mapsLoader.load();
      this.options = {
        mapId: 'DEMO_MAP_ID',
        renderingType: google.maps.RenderingType.VECTOR,
        gestureHandling: 'greedy',   // zoom, desplazamiento y rotación con gestos
        disableDefaultUI: true,
        clickableIcons: false
      };
      this.circleOptions = { strokeColor: '#4caf50', strokeOpacity: 0.4, strokeWeight: 1, fillColor: '#4caf50', fillOpacity: 0.22 };
      this.meMarkerOptions = {
        icon: { path: google.maps.SymbolPath.CIRCLE, scale: 9, fillColor: '#2e9e44', fillOpacity: 1, strokeColor: '#ffffff', strokeWeight: 3 },
        zIndex: 999
      };
      this.mapsReady = true;
    } catch (e) {
      console.error(e);
      this.showToast('No se pudo cargar Google Maps. Revisa la API Key.', 'danger');
    }
  }

  private async loadBranches() {
    try {
      const list = await firstValueFrom(this.getBranches.execute());
      this.branches = list.map(b => ({ ...b, position: { lat: b.lat, lng: b.lng } }));
      this.recompute();
    } catch (e) {
      console.error(e);
      this.showToast('No se pudieron cargar las sucursales', 'danger');
    }
  }

  private async loadHeader() {
    this.header = await firstValueFrom(this.getHeader.execute());
  }

  /** Pide permisos de ubicación y obtiene el GPS */
  private async locate() {
    try {
      const p = await this.getLocation.execute();
      this.locationError = '';
      this.applyPosition(p);
    } catch (e: any) {
      this.locationError =
        e?.message === 'permission-denied'
          ? 'Permiso de ubicación denegado. Actívalo en los ajustes del teléfono.'
          : 'No pudimos obtener tu ubicación. Activa el GPS e inténtalo de nuevo.';
    }
  }

  private applyPosition(p: { lat: number; lng: number; accuracy: number }) {
    this.me = { lat: p.lat, lng: p.lng };
    this.radius = Math.min(Math.max(p.accuracy || 40, 25), 150);
    this.center = this.me;   // la cámara se centra en la ubicación del dispositivo
    this.recompute();
  }

  private recompute() {
    const me = this.me;
    const list = this.branches.map(b => ({ ...b, distance: me ? formatDistance(distanceKm(me.lat, me.lng, b.lat, b.lng)) : undefined }));
    if (me) list.sort((a, b) => distanceKm(me.lat, me.lng, a.lat, a.lng) - distanceKm(me.lat, me.lng, b.lat, b.lng));
    this.branches = list;
    this.nearest = list.slice(0, 3);
  }

  async centerOnMe() {
    await this.locate();
    if (this.me) this.map?.googleMap?.panTo(this.me);
  }

  focus(b: BranchView) {
    this.map?.googleMap?.panTo(b.position);
    this.map?.googleMap?.setZoom(16);
  }

  onBranchClick(marker: MapMarker, b: BranchView) {
    this.selected = b;
    this.infoWindow?.open(marker);
  }

  money(n: number): string {
    return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  }

  private async showToast(message: string, color: 'danger' | 'success') {
    const t = await this.toast.create({ message, color, duration: 3000, position: 'top' });
    await t.present();
  }
}
