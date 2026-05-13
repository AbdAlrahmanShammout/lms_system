import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
import { extname, join } from 'path';

import { StoredFile } from '@/providers/storage/defs/stored-file.defs';

const ALLOWED_FILE_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;
const UPLOADS_DIRECTORY = 'uploads';

@Injectable()
export class StorageService {
  async saveExamAsset(file: Express.Multer.File, directoryName: string): Promise<StoredFile> {
    this.assertValidFile(file);
    const targetDirectory = join(process.cwd(), UPLOADS_DIRECTORY, directoryName);
    await mkdir(targetDirectory, { recursive: true });
    const fileName = `${randomUUID()}${extname(file.originalname)}`;
    const absolutePath = join(targetDirectory, fileName);
    await writeFile(absolutePath, file.buffer);
    return {
      path: join(UPLOADS_DIRECTORY, directoryName, fileName),
    };
  }

  private assertValidFile(
    file: Express.Multer.File | undefined,
  ): asserts file is Express.Multer.File {
    if (!file) {
      throw new BadRequestException('File is required');
    }
    if (
      !ALLOWED_FILE_MIME_TYPES.includes(file.mimetype as (typeof ALLOWED_FILE_MIME_TYPES)[number])
    ) {
      throw new BadRequestException('Only PDF and image files are supported');
    }
  }
}
