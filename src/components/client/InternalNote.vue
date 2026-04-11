<template>
  <div class="col-12">
    <div class="card">
      <LoadingIndicator :active="listLoading" />

      <div class="card-header">
        <h3 class="card-title">الملاحظات الداخلية</h3>
        <div class="card-actions">
          <a href="#" @click="showModalInrenalNote = true" class="btn btn-light">
            <!-- Download SVG icon from http://tabler-icons.io/i/plus -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-notes"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path
                d="M5 3m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"
              />
              <path d="M9 7l6 0" />
              <path d="M9 11l6 0" />
              <path d="M9 15l4 0" />
            </svg>
            ملاحظة جديدة
          </a>
        </div>
      </div>
      <div class="list-group list-group-flush list-group-hoverable">
        <div class="list-group-header">النشطة</div>
        <div id="active-notes">
          <TransitionGroup name="note">
            <div
              v-for="internalnote in active_internalnotes"
              class="list-group-item"
              :key="internalnote.id"
            >
              <InternalNoteItem @status-updated="reloadInternalNote" :internalnote="internalnote" />
            </div>
          </TransitionGroup>
        </div>

        <div class="list-group-header">المنتهية</div>
        <div id="finished-notes">
          <TransitionGroup name="note">
            <div
              v-for="internalnote in inactive_internalnotes"
              class="list-group-item"
              :key="internalnote.id"
            >
              <InternalNoteItem @status-updated="reloadInternalNote" :internalnote="internalnote" />
            </div>
          </TransitionGroup>
        </div>
      </div>
    </div>
    <ModalWindow :visible="showModalInrenalNote" @close="showModalInrenalNote = false">
      <form id="internalNoteForm" v-on:submit.prevent="addInternalNote">
        <div class="modal-content border-0">
          <div class="modal-header bg-primary-lt">
            <h5 class="modal-title text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler-note me-2"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                <path d="M13 20l7 -7"></path>
                <path
                  d="M13 20v-6a1 1 0 0 1 1 -1h6v-7a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7"
                ></path>
              </svg>
              إضافة ملاحظة داخلية
            </h5>
            <button type="button" class="btn-close" @click="showModalInrenalNote = false"></button>
          </div>

          <div class="modal-body">
            <div class="mb-3">
              <label for="internalNoteText" class="form-label fw-bold">الملاحظة</label>
              <textarea
                v-model="form.note"
                class="form-control shadow-none"
                id="internalNoteText"
                rows="4"
                placeholder="اكتب تفاصيل الملاحظة هنا..."
                :class="form_errors.note ? 'is-invalid' : ''"
              ></textarea>
              <div class="invalid-feedback">{{ form_errors.note?.[0] }}</div>
              <div class="text-muted small mt-2">
                هذه الملاحظة داخلية ولن تظهر في تقارير العميل المطبوعة.
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-link link-secondary me-auto"
              @click="showModalInrenalNote = false"
            >
              إلغاء
            </button>
            <button class="btn btn-primary" :disabled="actionLoading" type="submit">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler-plus"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
              >
                <path d="M12 5l0 14" />
                <path d="M5 12l14 0" />
              </svg>
              حفظ الملاحظة
            </button>
          </div>
        </div>
      </form>
    </ModalWindow>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';

import InternalNoteItem from '@/components/client/InternalNoteItem.vue';
import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import ModalWindow from '@/components/ui/ModalWindow.vue';
import { useApiAction } from '@/composables/useApiAction'; // 1. Import Action
import { useFormErrors } from '@/composables/useFormErrors'; // 2. Import Errors
import { useList } from '@/composables/useList';

const props = defineProps({
  clientID: {
    required: true,
  },
});

// --- State ---
const showModalInrenalNote = ref(false);
const form = reactive({
  note: '',
  status: 1,
  client: props.clientID,
});

// --- Composables ---
const { items: internalnotes, isLoading: listLoading } = useList(
  `/api/internal-note/?client=${props.clientID}`
);
const { performAction, isLoading: actionLoading } = useApiAction();
const { form_errors, setErrors, clearErrors } = useFormErrors();

// --- Computed ---
const active_internalnotes = computed(() =>
  internalnotes.value.filter((note) => note.status === 1)
);
const inactive_internalnotes = computed(() =>
  internalnotes.value.filter((note) => note.status === 0)
);

// --- Methods ---
const reloadInternalNote = (updatedNote) => {
  const index = internalnotes.value.findIndex((n) => n.id === updatedNote.id);
  if (index !== -1) {
    internalnotes.value[index] = updatedNote;
  }
};

const addInternalNote = async () => {
  clearErrors();

  const result = await performAction('/api/internal-note/', {
    method: 'post',
    body: form,
    successMsg: 'تم اضافة ملاحظة جديدة',
  });

  if (result.success) {
    // Update local list
    internalnotes.value.unshift(result.data);

    // Reset form
    form.note = '';
    form.status = 1;
    showModalInrenalNote.value = false;
  } else {
    // Map backend errors to form_errors
    setErrors(result.error);
  }
};
</script>
<style scoped>
.note-enter-active,
.note-leave-active {
  transition: all 0.3s ease;
}

.note-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.note-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
