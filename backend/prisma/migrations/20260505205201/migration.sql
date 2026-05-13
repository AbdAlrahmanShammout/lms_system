-- CreateEnum
CREATE TYPE "Role" AS ENUM ('super_admin', 'student');

-- CreateTable
CREATE TABLE "languages" (
    "language_id" SERIAL NOT NULL,
    "name" VARCHAR(255),
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "languages_pkey" PRIMARY KEY ("language_id")
);

-- CreateTable
CREATE TABLE "categories" (
    "category_id" SERIAL NOT NULL,
    "title" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("category_id")
);

-- CreateTable
CREATE TABLE "exam_types" (
    "exam_type_id" SERIAL NOT NULL,
    "name" VARCHAR(255),
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_types_pkey" PRIMARY KEY ("exam_type_id")
);

-- CreateTable
CREATE TABLE "question_types" (
    "question_type_id" SERIAL NOT NULL,
    "type" VARCHAR(100),
    "hint" TEXT,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "question_types_pkey" PRIMARY KEY ("question_type_id")
);

-- CreateTable
CREATE TABLE "exams" (
    "exam_id" SERIAL NOT NULL,
    "code" VARCHAR(50),
    "owner_id" INTEGER,
    "title" VARCHAR(255),
    "sub_title" VARCHAR(255),
    "image" VARCHAR(255),
    "grade_percentage" DECIMAL(5,2),
    "language_id" INTEGER,
    "status" VARCHAR(50),
    "number_of_questions" INTEGER,
    "category_id" INTEGER,
    "exam_type_id" INTEGER,
    "exam_time" INTEGER,
    "show_correction" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exams_pkey" PRIMARY KEY ("exam_id")
);

-- CreateTable
CREATE TABLE "exam_files" (
    "file_id" SERIAL NOT NULL,
    "exam_id" INTEGER,
    "path" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_files_pkey" PRIMARY KEY ("file_id")
);

-- CreateTable
CREATE TABLE "exam_instances" (
    "exam_instance_id" SERIAL NOT NULL,
    "exam_id" INTEGER,
    "name" VARCHAR(255),
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_instances_pkey" PRIMARY KEY ("exam_instance_id")
);

-- CreateTable
CREATE TABLE "exam_events" (
    "exam_event_id" SERIAL NOT NULL,
    "exam_id" INTEGER,
    "exam_instance_id" INTEGER,
    "start_date" TIMESTAMP(3),
    "end_date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_events_pkey" PRIMARY KEY ("exam_event_id")
);

-- CreateTable
CREATE TABLE "start_forms" (
    "start_form_id" SERIAL NOT NULL,
    "exam_instance_id" INTEGER,
    "title" VARCHAR(255),
    "sub_title" VARCHAR(255),
    "description" TEXT,
    "show_configuration" BOOLEAN,
    "show_condition" BOOLEAN,
    "image" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "start_forms_pkey" PRIMARY KEY ("start_form_id")
);

-- CreateTable
CREATE TABLE "end_forms" (
    "end_form_id" SERIAL NOT NULL,
    "exam_instance_id" INTEGER,
    "title" VARCHAR(255),
    "sub_title" VARCHAR(255),
    "description" TEXT,
    "show_configuration" BOOLEAN,
    "show_condition" BOOLEAN,
    "image" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "end_forms_pkey" PRIMARY KEY ("end_form_id")
);

-- CreateTable
CREATE TABLE "questions" (
    "question_id" SERIAL NOT NULL,
    "exam_instance_id" INTEGER,
    "question_type_id" INTEGER,
    "question_text" TEXT,
    "question_number" INTEGER,
    "correct_answer_grade" DECIMAL(5,2),
    "wrong_answer_grade" DECIMAL(5,2),
    "hint" TEXT,
    "show_grade" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "questions_pkey" PRIMARY KEY ("question_id")
);

-- CreateTable
CREATE TABLE "question_files" (
    "file_id" SERIAL NOT NULL,
    "question_id" INTEGER,
    "path" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "question_files_pkey" PRIMARY KEY ("file_id")
);

-- CreateTable
CREATE TABLE "question_fields" (
    "question_field_id" SERIAL NOT NULL,
    "question_id" INTEGER,
    "field" TEXT,
    "is_correct" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "question_fields_pkey" PRIMARY KEY ("question_field_id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "session_id" SERIAL NOT NULL,
    "course_id" INTEGER,
    "title" VARCHAR(255),
    "date" DATE,
    "start_time" TIME,
    "end_time" TIME,
    "actual_time" TIME,
    "URL" VARCHAR(255),
    "session_number" INTEGER,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("session_id")
);

-- CreateTable
CREATE TABLE "session_exam_events" (
    "session_exam_event_id" SERIAL NOT NULL,
    "session_id" INTEGER,
    "exam_event_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "session_exam_events_pkey" PRIMARY KEY ("session_exam_event_id")
);

-- CreateTable
CREATE TABLE "users" (
    "user_id" SERIAL NOT NULL,
    "url" VARCHAR(255),
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'student',
    "last_login_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "assignment_users" (
    "assignment_user_id" SERIAL NOT NULL,
    "exam_event_id" INTEGER,
    "trainee_id" INTEGER,
    "start_time" TIMESTAMP(3),
    "end_time" TIMESTAMP(3),
    "correct_answers_count" INTEGER,
    "wrong_answers_count" INTEGER,
    "grade" DECIMAL(5,2),
    "status" VARCHAR(50),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "assignment_users_pkey" PRIMARY KEY ("assignment_user_id")
);

-- CreateTable
CREATE TABLE "answers" (
    "answer_id" SERIAL NOT NULL,
    "assignment_user_id" INTEGER,
    "question_id" INTEGER,
    "question_field_id" INTEGER,
    "due_grade" DECIMAL(5,2),
    "file_path" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "answers_pkey" PRIMARY KEY ("answer_id")
);

-- CreateTable
CREATE TABLE "admins" (
    "admin_id" SERIAL NOT NULL,
    "account_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admins_pkey" PRIMARY KEY ("admin_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "admins_account_id_key" ON "admins"("account_id");

-- AddForeignKey
ALTER TABLE "exams" ADD CONSTRAINT "exams_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "admins"("admin_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exams" ADD CONSTRAINT "exams_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "languages"("language_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exams" ADD CONSTRAINT "exams_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("category_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exams" ADD CONSTRAINT "exams_exam_type_id_fkey" FOREIGN KEY ("exam_type_id") REFERENCES "exam_types"("exam_type_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_files" ADD CONSTRAINT "exam_files_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "exams"("exam_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_instances" ADD CONSTRAINT "exam_instances_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "exams"("exam_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_events" ADD CONSTRAINT "exam_events_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "exams"("exam_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_events" ADD CONSTRAINT "exam_events_exam_instance_id_fkey" FOREIGN KEY ("exam_instance_id") REFERENCES "exam_instances"("exam_instance_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "start_forms" ADD CONSTRAINT "start_forms_exam_instance_id_fkey" FOREIGN KEY ("exam_instance_id") REFERENCES "exam_instances"("exam_instance_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "end_forms" ADD CONSTRAINT "end_forms_exam_instance_id_fkey" FOREIGN KEY ("exam_instance_id") REFERENCES "exam_instances"("exam_instance_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "questions" ADD CONSTRAINT "questions_exam_instance_id_fkey" FOREIGN KEY ("exam_instance_id") REFERENCES "exam_instances"("exam_instance_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "questions" ADD CONSTRAINT "questions_question_type_id_fkey" FOREIGN KEY ("question_type_id") REFERENCES "question_types"("question_type_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "question_files" ADD CONSTRAINT "question_files_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "questions"("question_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "question_fields" ADD CONSTRAINT "question_fields_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "questions"("question_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "session_exam_events" ADD CONSTRAINT "session_exam_events_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "sessions"("session_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "session_exam_events" ADD CONSTRAINT "session_exam_events_exam_event_id_fkey" FOREIGN KEY ("exam_event_id") REFERENCES "exam_events"("exam_event_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignment_users" ADD CONSTRAINT "assignment_users_exam_event_id_fkey" FOREIGN KEY ("exam_event_id") REFERENCES "exam_events"("exam_event_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignment_users" ADD CONSTRAINT "assignment_users_trainee_id_fkey" FOREIGN KEY ("trainee_id") REFERENCES "users"("user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "answers" ADD CONSTRAINT "answers_assignment_user_id_fkey" FOREIGN KEY ("assignment_user_id") REFERENCES "assignment_users"("assignment_user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "answers" ADD CONSTRAINT "answers_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "questions"("question_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "answers" ADD CONSTRAINT "answers_question_field_id_fkey" FOREIGN KEY ("question_field_id") REFERENCES "question_fields"("question_field_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "admins" ADD CONSTRAINT "admins_account_id_fkey" FOREIGN KEY ("account_id") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;
