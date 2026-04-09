<template>
  <div class="col-12">
    <div class="card">
      <LoadingIndicator :active="listLoading" />

      <div class="card-header">
        <h3 class="card-title">الملاحظات الداخلية</h3>
        <div class="card-actions">
          <a href="#" @click="showModal = true" class="btn btn-light">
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

    <ModalWindow :visible="showModal" @close="showModal = false">
      <form id="internalNoteForm" v-on:submit.prevent="addInternalNote">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="internalNoteModalLabel">أضف ملاحظة</h5>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label for="internalNoteText" class="form-label">الملاحضة</label>
              <textarea
                v-model="form.note"
                class="form-control"
                id="internalNoteText"
                rows="3"
                :class="form_errors.note ? 'is-invalid' : ''"
              />
              <div class="invalid-feedback">{{ form_errors.note?.[0] }}</div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary ms-auto" :disabled="actionLoading" type="submit">
              اضافة
            </button>
            <button type="button" class="btn" @click="showModal = false" data-bs-dismiss="modal">
              الغاء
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
const showModal = ref(false);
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
    showModal.value = false;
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
