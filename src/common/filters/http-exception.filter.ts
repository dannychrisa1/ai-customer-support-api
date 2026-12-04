import {
  ArgumentsHost,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';

export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      let formattedMessage = 'An error occurred';

      if (typeof exceptionResponse === 'string') {
        formattedMessage = exceptionResponse;
      } else if (
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null &&
        'message' in exceptionResponse
      ) {
        const responseMessage = (exceptionResponse as { message?: unknown })
          .message;

        if (typeof responseMessage === 'string') {
          formattedMessage = responseMessage;
        } else if (
          Array.isArray(responseMessage) &&
          responseMessage.every((item) => typeof item === 'string')
        ) {
          formattedMessage = responseMessage.join(', ');
        }
      }

      response.status(status).json({
        success: false,
        message: formattedMessage,
        statusCode: status,
      });
    } else {
      if (exception instanceof Error) {
        this.logger.error(
          exception.message,
          exception.stack,
          HttpExceptionFilter.name,
        );
      } else {
        this.logger.error(exception);
      }

      response.status(500).json({
        success: false,
        message: 'Internal server error',
        statusCode: 500,
      });
    }
  }

  private readonly logger = new Logger(HttpExceptionFilter.name);
}
