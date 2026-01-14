import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogQrComponent } from './dialog-qr.component';

describe('DialogQRComponent', () => {
    let component: DialogQrComponent;
    let fixture: ComponentFixture<DialogQRComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [DialogQRComponent],
        });
        fixture = TestBed.createComponent(DialogQRComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
