export class Invoice {
  id!: string;
  amount!: number;
  dueDate!: Date;
  userId!: string;
  createdAt!: Date;
  updatedAt: Date | null = null;

  constructor(partial: Partial<Invoice>) {
    Object.assign(this, partial);
  }
}
