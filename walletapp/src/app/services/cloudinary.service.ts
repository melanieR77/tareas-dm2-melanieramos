import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { CloudinaryUploadResponse } from '../models/cloudinary.model';

@Injectable({ providedIn: 'root' })
export class CloudinaryService {
  constructor(private http: HttpClient) {}

  /**
   * Sube una imagen (data URL / base64) a Cloudinary con un upload preset "unsigned".
   * Devuelve la secure_url de la imagen.
   * Nota: esta URL NO es de nuestro API, por eso el interceptor no le agrega el Bearer token.
   */
  upload(file: string, folder: string, name: string): Observable<string> {
    const formData = new FormData();
    formData.append('upload_preset', environment.cloudinary.uploadPreset);
    formData.append('folder', folder);
    formData.append('public_id', name);
    formData.append('file', file);

    const url = `https://api.cloudinary.com/v1_1/${environment.cloudinary.cloudName}/image/upload`;
    return this.http.post<CloudinaryUploadResponse>(url, formData).pipe(map(res => res.secure_url));
  }
}
