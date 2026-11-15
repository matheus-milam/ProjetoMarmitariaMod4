export class AppError extends Error {
	constructor(message: string, public readonly statusCode: number) {
		super(message);
		this.name = new.target.name;
	}
}

export class ValidationError extends AppError {
	constructor(message: string) {
		super(message, 400);
	}
}

export class NotFoundError extends AppError {
	constructor(message: string = "Recurso não encontrado") {
		super(message, 404);
	}
}
