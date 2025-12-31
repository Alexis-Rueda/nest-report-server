import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

import PdfPrinter from 'pdfmake';
import { TDocumentDefinitions } from 'pdfmake/interfaces';

var fonts = {
  Roboto: {
    normal: 'fonts/Roboto-Regular.ttf',
    bold: 'fonts/Roboto-Medium.ttf',
    italics: 'fonts/Roboto-Italic.ttf',
    bolditalics: 'fonts/Roboto-MediumItalic.ttf'
  }
};

@Injectable()
export class BasicReportsService extends PrismaClient implements OnModuleInit {
  
  async onModuleInit() {
    await this.$connect();
    console.log('Connected to the database');
  }

  hello() {
    const printer = new PdfPrinter(fonts);
    const docDefinitions: TDocumentDefinitions = {
      content: [ 'Hello World!' ]
    };

    const doc = printer.createPdfKitDocument(docDefinitions);
    return doc;
  }
}