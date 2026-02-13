import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AlunoService } from '../../services/aluno.service';
import { Aluno } from '../../model/aluno';

@Component({
  selector: 'app-aluno-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './aluno-form.html',
  styleUrl: './aluno-form.css',
})
export class AlunoForm {
  aluno: Aluno = { nome: '', email: '', curso: '', matricula: '' };
  editando = false;

  constructor(
    private alunoService: AlunoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.editando = true;
      this.alunoService.getAluno(Number(id)).subscribe({
        next: (aluno) => this.aluno = aluno
      });
    }
  }

  salvar() {
    if (this.editando) {
      this.alunoService.updateAluno(this.aluno.id!, this.aluno).subscribe({
        next: () => {
          alert('Aluno atualizado!');
          this.router.navigate(['/alunos']);
        }
      });
    } else {
      this.alunoService.createAluno(this.aluno).subscribe({
        next: () => {
          alert('Aluno cadastrado!');
          this.router.navigate(['/alunos']);
        }
      });
    }
  }

}
