import { Module } from '@nestjs/common';

import { AdminModule } from '@/modules/admin/admin.module';
import { AnswerModule } from '@/modules/answer/answer.module';
import { AssignmentUserModule } from '@/modules/assignment-user/assignment-user.module';
import { CategoryModule } from '@/modules/category/category.module';
import { EndFormModule } from '@/modules/end-form/end-form.module';
import { ExamEventModule } from '@/modules/exam-event/exam-event.module';
import { ExamFileModule } from '@/modules/exam-file/exam-file.module';
import { ExamInstanceModule } from '@/modules/exam-instance/exam-instance.module';
import { ExamModule } from '@/modules/exam/exam.module';
import { ExamTypeModule } from '@/modules/exam-type/exam-type.module';
import { GradingModule } from '@/modules/grading/grading.module';
import { LanguageModule } from '@/modules/language/language.module';
import { QuestionFieldModule } from '@/modules/question-field/question-field.module';
import { QuestionFileModule } from '@/modules/question-file/question-file.module';
import { QuestionModule } from '@/modules/question/question.module';
import { QuestionTypeModule } from '@/modules/question-type/question-type.module';
import { SessionExamEventModule } from '@/modules/session-exam-event/session-exam-event.module';
import { SessionModule } from '@/modules/session/session.module';
import { StartFormModule } from '@/modules/start-form/start-form.module';
import { UserModule } from '@/modules/user/user.module';

@Module({
  imports: [
    UserModule,
    AdminModule,
    LanguageModule,
    CategoryModule,
    ExamTypeModule,
    QuestionTypeModule,
    ExamModule,
    ExamInstanceModule,
    StartFormModule,
    EndFormModule,
    QuestionModule,
    QuestionFieldModule,
    ExamFileModule,
    QuestionFileModule,
    ExamEventModule,
    SessionModule,
    SessionExamEventModule,
    AssignmentUserModule,
    AnswerModule,
    GradingModule,
  ],
})
export class FeatureBundleModule {}
