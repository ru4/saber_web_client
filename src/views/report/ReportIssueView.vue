<template>
  <body class="A4" :dir="locale === 'ar' ? 'rtl' : 'ltr'" v-if="pin">
    <div
      v-if="!issue.status"
      class="noprint"
      style="
        position: fixed;
        top: 0;
        left: 0;
        background-color: yellow;
        width: 100%;
        height: 50px;
        z-index: 9999;
        text-align: center;
        font-size: xx-large;
      "
    >
      {{ t('report.cancelled_warning') }}
    </div>

    <section class="sheet padding-10mm">
      <article style="padding-top: 35mm" v-if="!isLoading">
        <h2 style="font-size: 20pt; margin: 0; text-align: center">{{ t('report.title') }}</h2>
        <hr />
        <table style="width: 100%">
          <tbody>
            <tr>
              <td colspan="2" class="text-bold nowrap font-12">
                <span class="font-14">{{ t('report.name') }}: {{ issue.client_data?.name }}</span>
                <br />
                <span class="font-11">{{ t('report.dob') }}: {{ issue.client_data?.dob }}</span>
                <br />
                <span class="font-11"
                  >{{ t('report.exam_date') }}: {{ issue.report_data.report_date }}</span
                >
              </td>

              <td
                class="qr-image"
                :class="locale === 'ar' ? 'dir-ltr' : 'dir-rtl'"
                style="padding: 0px"
                rowspan="4"
              >
                <span
                  style="
                    display: inline-block;
                    background: #eee;
                    width: 120px;
                    height: 159px;
                    border: 3px solid #000;
                    overflow: hidden;
                  "
                >
                  <img
                    v-if="allow_photo"
                    :src="issue.client_data?.photo"
                    alt="client photo"
                    style="display: block; height: 100%; margin: 0 auto"
                  />
                </span>
                <table
                  style="
                    font-size: 12px;
                    margin-left: 5px;
                    border: 3pt solid #000;
                    font-family: 'Arial';
                    display: inline-block;
                    height: 159px;
                  "
                >
                  <tbody>
                    <tr>
                      <td style="padding: 0">
                        <p style="margin: 0" class="nowrap dir-ltr text-bold">
                          SABERTESTS.COM<br />
                          ID: {{ get_issue_uid(issue_uid) }}
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 0">
                        <p style="margin: 0" class="nowrap dir-ltr text-bold">PIN: {{ pin }}</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 0; text-align: center">
                        <vue-qrcode
                          id="qrcode"
                          type="image/png"
                          :value="issue.qr_code"
                          :color="{ dark: '#000000ff', light: '#ffffffff' }"
                          :height="94.48"
                        ></vue-qrcode>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td class="text-bold font-12 nowrap">
                {{ t('report.nationality') }}: {{ issue.client_data?.nationality }}
              </td>
              <td class="text-bold font-12 nowrap">
                {{ t('report.passport_no') }}: {{ issue.client_data?.passport_no }}
              </td>
            </tr>
            <tr>
              <td class="text-bold font-12 nowrap">
                {{ t('report.marital_status') }}: {{ issue.client_data?.marital_status }}
              </td>
              <td class="text-bold font-12 nowrap">
                {{ t('report.place_of_issue') }}: {{ issue.client_data?.place_of_issue }}
              </td>
            </tr>
            <tr>
              <td class="text-bold font-12 nowrap">
                {{ t('report.occupation') }}:
                {{ issue.client_data?.occupation_name || issue.client_data?.occupation }}
              </td>
              <td class="text-bold font-12 nowrap">
                {{ t('report.date_of_issue') }}: {{ issue.client_data?.date_of_issue }}
              </td>
            </tr>
            <template v-if="issue.client_data?.application_no">
              <tr>
                <td colspan="3" class="subtitle center-text font-12">
                  {{ t('report.office_data') }}
                </td>
              </tr>
              <tr>
                <td class="text-bold font-12 nowrap">
                  {{ t('report.application_no') }}: {{ issue.client_data?.application_no }}
                </td>
                <td colspan="2" class="text-bold font-12 nowrap">
                  {{ t('report.office_name') }}: {{ issue.client_data?.office_name }}
                </td>
              </tr>
              <tr>
                <td class="text-bold font-12 nowrap">
                  {{ t('report.letter_no') }}: {{ issue.client_data?.letter_no }}
                </td>
                <td colspan="2" class="text-bold font-12 nowrap">
                  {{ t('report.letter_date') }}: {{ issue.client_data?.letter_date }}
                </td>
              </tr>
            </template>
          </tbody>
        </table>

        <hr />
        <table class="font-10" style="width: 100%">
          <tbody>
            <tr>
              <td>
                {{ t('report.history_diseases') }}
                <template v-if="issue.report_data.history_of_respiratory_diseases"
                  >&#9745;</template
                >
                <template v-else>&#9634;</template>
              </td>
              <td>
                {{ t('report.mental_diseases') }}
                <template v-if="issue.report_data.mental_illnesses">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
            </tr>
          </tbody>
        </table>

        <table
          class="report-details-table font-12"
          border="1"
          cellspacing="0"
          cellpadding="0"
          style="width: 100%"
        >
          <tbody>
            <tr>
              <td colspan="3" style="width: 45%" class="subtitle center-text">
                {{ t('report.general_exam') }}
              </td>
              <td colspan="4" class="subtitle center-text">{{ t('report.lab_tests') }}</td>
            </tr>
            <tr>
              <td rowspan="2" class="center-text">{{ t('report.eyesight') }}</td>
              <td colspan="2" class="nowrap">
                {{ t('report.right_eye') }}: <br />
                {{ choices.normality[issue.report_data.right_eye]?.display_name }}
              </td>
              <td colspan="4" rowspan="2" class="br-0 left-text nowrap align-top">
                <span class="english-font"
                  >General urine examination:
                  {{ get_normality_en(issue.report_data.general_urine_examination) }}</span
                ><br />
                <span class="english-font">Sugar: {{ issue.report_data.sugar || 'nil' }}</span
                ><br />
                <span class="english-font">Albumin: {{ issue.report_data.albumin || 'nil' }}</span>
                <template v-if="locale !== 'en'">
                  <br />
                  {{ t('report.urine_exam') }}:

                  {{ choices.normality[issue.report_data.general_urine_examination]?.display_name }}
                </template>
              </td>
            </tr>
            <tr>
              <td colspan="2" class="nowrap">
                {{ t('report.left_eye') }}: <br />
                {{ choices.normality[issue.report_data.left_eye]?.display_name }}
              </td>
            </tr>
            <tr>
              <td>
                {{ t('report.other_eye_diseases') }}: {{ issue.report_data.other_eyes_illnesses }}
              </td>
              <td colspan="2"></td>
              <td colspan="4" rowspan="3" class="br-0 align-top left-text nowrap">
                <span class="english-font"
                  >General stool examination:
                  {{ get_normality_en(issue.report_data.general_stool_examination) }}</span
                ><br />
                <span class="english-font">Worms: {{ issue.report_data.worms || 'nil' }}</span
                ><br />
                <span class="english-font">Bacteria: {{ issue.report_data.bacteria || 'nil' }}</span
                ><br />
                <span class="english-font"
                  >V.Cholera: {{ issue.report_data.v_cholera || 'nil' }}</span
                >
                <template v-if="locale !== 'en'">
                  <br />
                  {{ t('report.stool_exam') }}:
                  {{ choices.normality[issue.report_data.general_stool_examination]?.display_name }}
                </template>
              </td>
            </tr>
            <tr>
              <td class="subtitle center-text">{{ t('report.test_type') }}</td>
              <td style="width: 10%" class="subtitle center-text">{{ t('report.normal') }}</td>
              <td style="width: 10%" class="subtitle center-text">{{ t('report.abnormal') }}</td>
            </tr>
            <tr>
              <td>{{ t('report.hearing') }}</td>
              <td><template v-if="!issue.report_data.hearing">&#10004;</template></td>
              <td><template v-if="issue.report_data.hearing">&#10004;</template></td>
            </tr>
            <tr>
              <td class="nowrap right-text">
                {{ t('report.chest_xray') }} <span class="dir-ltr english-font">C.X.R</span>
              </td>
              <td><template v-if="!issue.report_data.chest_xray">&#10004;</template></td>
              <td><template v-if="issue.report_data.chest_xray">&#10004;</template></td>
              <td colspan="4" class="subtitle center-text">
                {{ t('report.blood_plasma_tests') }}
                <span class="english-font">Blood &amp; Plasma Tests</span>
              </td>
            </tr>
            <tr>
              <td>{{ t('report.ecg') }} <span class="english-font">ECG</span></td>
              <td><template v-if="!issue.report_data.ecg">&#10004;</template></td>
              <td><template v-if="issue.report_data.ecg">&#10004;</template></td>
              <td>{{ t('report.hiv_exam') }}</td>
              <td class="nowrap center-text dir-ltr english-font">
                Positive <template v-if="issue.report_data.hiv">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr english-font">
                Negative <template v-if="!issue.report_data.hiv">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="left-text br-0 dir-ltr english-font">H.I.V</td>
            </tr>
            <tr>
              <td class="right-text">{{ t('report.clinical_lungs') }}</td>
              <td>
                <template v-if="!issue.report_data.clinical_examination_of_lungs"
                  >&#10004;</template
                >
              </td>
              <td>
                <template v-if="issue.report_data.clinical_examination_of_lungs">&#10004;</template>
              </td>
              <td class="nowrap right-text">{{ t('report.hepatitis_b') }}</td>
              <td class="nowrap center-text dir-ltr english-font">
                Positive <template v-if="issue.report_data.hbsag">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr english-font">
                Negative <template v-if="!issue.report_data.hbsag">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="left-text br-0 dir-ltr english-font">H.B.S.Ag</td>
            </tr>
            <tr>
              <td>{{ t('report.clinical_abdomen') }}</td>
              <td>
                <template v-if="!issue.report_data.abdominal_clinical_examination"
                  >&#10004;</template
                >
              </td>
              <td>
                <template v-if="issue.report_data.abdominal_clinical_examination"
                  >&#10004;</template
                >
              </td>
              <td class="nowrap right-text">{{ t('report.hepatitis_c') }}</td>
              <td class="nowrap center-text dir-ltr english-font">
                Positive <template v-if="issue.report_data.hcv">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr english-font">
                Negative <template v-if="!issue.report_data.hcv">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="left-text br-0 dir-ltr english-font">H.C.V.</td>
            </tr>
            <tr>
              <td class="right-text">{{ t('report.clinical_limbs') }}</td>
              <td>
                <template v-if="!issue.report_data.clinical_examination_of_limbs"
                  >&#10004;</template
                >
              </td>
              <td>
                <template v-if="issue.report_data.clinical_examination_of_limbs">&#10004;</template>
              </td>
              <td class="nowrap right-text">{{ t('report.syphilis') }}</td>
              <td class="nowrap center-text dir-ltr english-font">
                Positive <template v-if="issue.report_data.vdrl">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr english-font">
                Negative <template v-if="!issue.report_data.vdrl">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="left-text br-0 dir-ltr english-font">V.D.R.L.</td>
            </tr>
            <tr>
              <td class="right-text">{{ t('report.clinical_skin') }}</td>
              <td>
                <template v-if="!issue.report_data.clinical_examination_of_skin">&#10004;</template>
              </td>
              <td>
                <template v-if="issue.report_data.clinical_examination_of_skin">&#10004;</template>
              </td>
              <td>{{ t('report.malaria') }}</td>
              <td class="nowrap center-text dir-ltr english-font">
                Positive <template v-if="issue.report_data.mps">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr english-font">
                Negative <template v-if="!issue.report_data.mps">&#9745;</template
                ><template v-else>&#9634;</template>
              </td>
              <td class="left-text br-0 dir-ltr english-font">M.P.S</td>
            </tr>
            <tr>
              <td>{{ t('report.height') }}</td>
              <td colspan="2" class="center-text">
                {{ issue.client_data?.last_height || issue.client_data?.height }}
                {{ t('report.cm') }}
              </td>
              <td colspan="1" class="nowrap bl-0">{{ t('report.blood_sugar') }}:</td>
              <td colspan="2" class="bl-0 br-0 dir-ltr english-font center-text">
                {{ issue.report_data.b_sugar }} mg/dl
              </td>
              <td class="left-text br-0 dir-ltr english-font">Bl. sugar:</td>
            </tr>
            <tr>
              <td colspan="3"></td>
              <td class="nowrap bl-0">{{ t('report.blood_urea') }}:</td>
              <td colspan="2" class="bl-0 br-0 dir-ltr english-font center-text">
                {{ issue.report_data.b_urea }} mg/dl
              </td>
              <td class="left-text br-0 dir-ltr english-font">B. Urea:</td>
            </tr>
            <tr>
              <td colspan="3">
                {{ t('report.blood_pressure') }}: {{ issue.report_data.blood_pressure }}
                {{ t('report.mmhg') }}
              </td>
              <td class="bl-0">{{ t('report.tbs') }}</td>
              <td colspan="2" class="bl-0 br-0 dir-ltr english-font center-text">
                {{ issue.report_data.tbs }} mg/dl
              </td>
              <td class="left-text br-0 dir-ltr english-font">TBS:</td>
            </tr>
            <tr>
              <td colspan="3" rowspan="2">
                {{ t('report.note') }}: {{ issue.report_data.general_examination_notes }}
              </td>
            </tr>
            <tr>
              <td colspan="4">{{ t('report.note') }}: {{ issue.report_data.lab_tests_notes }}</td>
            </tr>
          </tbody>
        </table>

        <table class="font-11" style="width: 100%">
          <tbody>
            <tr>
              <td class="subtitle" style="width: 15%">{{ t('report.result') }}:</td>
              <td class="subtitle right-text" style="width: 10%">{{ t('report.fit') }}</td>
              <td style="width: 10%">
                <template v-if="!issue.report_data.result">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td colspan="3"></td>
            </tr>
            <tr>
              <td style=""></td>
              <td class="subtitle right-text">{{ t('report.unfit') }}</td>
              <td style="width: 10%">
                <template v-if="issue.report_data.result">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td colspan="3"></td>
            </tr>
          </tbody>
        </table>
        <br />
        <table class="font-11" style="width: 100%">
          <tbody>
            <tr class="align-top">
              <td style="width: 50%" class="subtitle center-text">
                {{ t('report.lab_head') }}
              </td>
              <td style="width: 50%" class="subtitle center-text">
                {{ issue.doctor.first_name }} {{ issue.doctor.last_name }}<br />
                {{ t('report.doctor') }}
              </td>
            </tr>
          </tbody>
        </table>
        <br />
      </article>
      <LoadingIndicator :active="isLoading" />
    </section>
  </body>
</template>

<style scoped>
[dir='ltr'] {
  --base-font-11: 10pt;
  --base-font-14: 12pt;
  --base-font-12: 10pt;
  --base-font-10: 9.5pt;
  --base-right-text: right;
}

/* When the direction is RTL (Arabic), we keep the original size */
[dir='rtl'] {
  --base-font-11: 11pt;
  --base-font-14: 12pt;
  --base-font-12: 11pt;
  --base-font-10: 10pt;

  --base-right-text: right;
}

body {
  margin: 0;
}

.sheet {
  margin: 0;
}

body.A4 .sheet {
  width: 180mm;
  height: auto;
}

/** For screen preview **/

/** Fix for Chrome issue #273306 **/

.A4 {
  /* display: flex; */
  justify-content: center;
  font-family: 'Traditional Arabic';
  font-weight: bold;
}

.sheet {
  margin: 0 auto;
}

.A4 hr {
  margin: 0;
}

.center-text {
  text-align: center;
}

.report-details-table td {
  border-width: thin;
}

.left-text {
  text-align: left;
}

.right-text {
  text-align: --base-right-text;
}

.align-top {
  vertical-align: top;
}

.subtitle {
  font-weight: bold;
}

td {
  padding: 0 5pt;
}

.bt-0 {
  border-left: 0;
}

.bb-0 {
  border-bottom: 0;
}

.br-0 {
  border-right: 0;
}

.bl-0 {
  border-left: 0;
}

.nowrap {
  white-space: nowrap;
}

.dir-ltr {
  direction: ltr;
}
.dir-rtl {
  direction: rtl;
}

.qr-image.dir-rtl > table {
  margin-right: 5px;
}

.text-bold {
  font-weight: bold;
}
.font-10 {
  font-size: var(--base-font-10);
}

.font-11 {
  font-size: var(--base-font-11);
}

.font-12 {
  font-size: var(--base-font-12);
}

.font-14 {
  font-size: var(--base-font-14);
}
</style>
<script setup>
import { onMounted, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import VueQrcode from 'vue-qrcode';
import { useRoute } from 'vue-router';

import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import api from '@/services/api';
import { get_issue_uid } from '@/utils/utils.js';

// --- State ---
const route = useRoute();
const { t, locale } = useI18n();
// Reactive state
const issue = reactive({
  id: '',
  issue_uid: '',
  random_pin: '',
  qr_code: '',
  report_data: {},
  doctor: {},
  created: '',
  status: 1,
});

const choices = reactive({
  nationality: '',
  marital_status: '',
  fittness: '',
  positivity: '',
  normality: '',
  status: '',
});

const issue_uid = ref(0);
const pin = ref(0);
const allow_photo = ref(true);
const isLoading = ref(false);

// --- Actions ---
const getData = async () => {
  isLoading.value = true;
  try {
    const response = await api.get(
      `/api/report-issue/${issue_uid.value}/?pin=${pin.value}&lang=${locale.value}`
    );
    const options_response = await api.get(`/api/choices/?lang=${locale.value}`);

    if (options_response) {
      Object.assign(choices, options_response.data);
    }

    if (response) {
      Object.assign(issue, response.data);
    }
  } catch (error) {
    console.error('Failed to fetch the report:', error);
  } finally {
    isLoading.value = false;
  }
};

const get_normality_en = (value) => {
  return value ? 'Abnormal' : 'Normal';
};

// --- Lifecycle ---
onMounted(() => {
  issue_uid.value = route.params.issue_uid;
  pin.value = route.params.pin;

  getData();
});
</script>
