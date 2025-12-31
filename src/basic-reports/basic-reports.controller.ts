import { Controller, Get, Res } from '@nestjs/common';
import { BasicReportsService } from './basic-reports.service';
import type { Response } from 'express';

@Controller('basic-reports')
export class BasicReportsController {
  constructor(private readonly basicReportsService: BasicReportsService) {}

  @Get()
  hello(@Res() res: Response) {
    const pdfDoc = this.basicReportsService.hello();

    res.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Basic PDF Report';
    pdfDoc.pipe(res);
    pdfDoc.end();

  }
}