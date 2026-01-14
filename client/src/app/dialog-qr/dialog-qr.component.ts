import { Component, HostListener } from '@angular/core';
import { MatchRoomService } from '@app/services/match-room/match-room.service';
import { environment } from '../../environments/environment';

@Component({
    selector: 'app-dialog-qr',
    templateUrl: './dialog-qr.component.html',
    styleUrls: ['./dialog-qr.component.scss'],
})
export class DialogQrComponent {
    qrCodeLink: string;
    qrCodeWidth: number = window.innerWidth / 2;

    constructor(public matchRoomService: MatchRoomService) {
        this.qrCodeLink = `${environment.hostUrl}:${environment.hostPort}/#/qr-login?code=${this.matchRoomService.getRoomCode()}`;
    }

    @HostListener('window:resize', ['$event'])
    onResize(): void {
        this.qrCodeWidth = window.innerWidth / 2;
    }
}
