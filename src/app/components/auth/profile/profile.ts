import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
@Component({
  selector: 'app-profile',
  imports: [],
  standalone: true,
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class Profile {

  user: any = {};

constructor(public auth: AuthService) {}

ngOnInit() {
// Appel au backend pour récupérer les infos du profil
}

}
