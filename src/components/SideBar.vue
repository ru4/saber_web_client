<template>
  <aside class="navbar navbar-vertical navbar-expand-lg navbar-dark">
    <div class="container-fluid">
      <button
        @click="sideToggle()"
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbar-menu"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <h1 class="navbar-brand navbar-brand-autodark">
        <a href="/">
          <img
            src="@/assets/logo.png"
            height="80"
            alt="مستشفى صابر"
            class="navbar-brand"
          />
        </a>
      </h1>

      <div
        class="collapse navbar-collapse"
        :class="isMenuShowen ? 'show' : ''"
        id="navbar-menu"
      >
        <ul class="navbar-nav pt-lg-3">
          <li class="nav-item dropdown">
            <a
              @click="dropdownToggle()"
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
            >
              <span class="nav-link-title">
                المستخدم: {{ username }}<br />
                <small v-if="role == ROLES.ADMIN">ADMIN</small>
                <small v-if="role == ROLES.RECEPTIONIST">Receptionist</small>
                <small v-if="role == ROLES.LAB">Lab</small>
                <small v-if="role == ROLES.DOCTOR">Doctor</small>
              </span>
            </a>

            <div class="dropdown-menu" :class="{ show: isUserDropActive }">
              <div class="dropdown-menu-columns">
                <div class="dropdown-menu-column">
                  <button @click="logout()" class="dropdown-item">
                    <span class="nav-link-icon d-md-none d-lg-inline-block">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="icon icon-tabler-logout"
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
                        <path
                          d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"
                        ></path>
                        <path d="M7 12h14l-3 -3m0 6l3 -3"></path>
                      </svg>
                    </span>
                    <span class="nav-link-title">تسجيل خروج</span>
                  </button>
                </div>
              </div>
            </div>
          </li>

          <li class="nav-item"><div class="dropdown-divider"></div></li>

          <li class="nav-item" :class="{ active: $route.name === 'home' }">
            <router-link to="/" class="nav-link">
              <span class="nav-link-title"> اللوحة الرئيسية </span>
            </router-link>
          </li>

          <template
            v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR || role == ROLES.LAB"
          >
            <li class="nav-item" :class="{ active: $route.name === 'sample' }">
              <router-link to="/sample/" class="nav-link">
                <span class="nav-link-title"> العينات </span>
              </router-link>
            </li>
          </template>

          <template v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR">
            <li class="nav-item" :class="{ active: $route.name === 'report' }">
              <router-link to="/report/" class="nav-link">
                <span class="nav-link-title"> الفحوصات </span>
              </router-link>
            </li>
          </template>

          <li class="nav-item" :class="{ active: $route.name === 'client' }">
            <router-link to="/client/" class="nav-link">
              <span class="nav-link-title"> قائمة العملاء </span>
            </router-link>
          </li>

          <template v-if="role == ROLES.ADMIN || role == ROLES.RECEPTIONIST">
            <li class="nav-item" :class="{ active: $route.name === 'add_client' }">
              <router-link to="/client/add/" class="nav-link">
                <span class="nav-link-title"> إضافة عميل جديد </span>
              </router-link>
            </li>
          </template>

          <template v-if="role == ROLES.ADMIN">
            <li class="nav-item"><div class="dropdown-divider"></div></li>
            <li class="nav-item" :class="{ active: $route.name.includes('user') }">
              <router-link to="/admin/users/" class="nav-link">
                <span class="nav-link-title"> المستخدمين </span>
              </router-link>
            </li>
            <li class="nav-item" :class="{ active: $route.name.includes('logs') }">
              <router-link to="/admin/logs/" class="nav-link">
                <span class="nav-link-title"> السجلات </span>
              </router-link>
            </li>
            <li class="nav-item" :class="{ active: $route.name.includes('moderations') }">
              <router-link to="/admin/moderations/" class="nav-link">
                <span class="nav-link-title"> عمليات التعديل </span>
              </router-link>
            </li>
          </template>

          <template v-if="role == ROLES.ADMIN">
            <li class="nav-item"><div class="dropdown-divider"></div></li>
            <li class="nav-item" :class="{ active: $route.name.includes('office') }">
              <router-link to="/office/" class="nav-link">
                <span class="nav-link-title"> المكاتب </span>
              </router-link>
            </li>
            <li class="nav-item" :class="{ active: $route.name.includes('occupation') }">
              <router-link to="/occupation/" class="nav-link">
                <span class="nav-link-title"> المهن </span>
              </router-link>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import axios from "axios";
import AuthService from "@/services/AuthService.js";
import { ROLES } from "@/constants.js";

// --- Setup ---
const store = useStore();
const router = useRouter();

// --- UI State ---
const isUserDropActive = ref(false); // Controls user profile dropdown
const isMenuShowen = ref(false); // Controls mobile sidebar collapse

// --- Computed Data ---
// Fetches user identity and permissions from Vuex store
const username = computed(() => store.getters.getUser.username);
const role = computed(() => store.getters.getUser.role);

// --- Actions ---
const logout = async () => {
  try {
    await AuthService.logout(axios);
    store.dispatch("logout");
    router.push("/login/");
  } catch (error) {
    console.error("Logout failed", error);
  }
};

const dropdownToggle = () => {
  isUserDropActive.value = !isUserDropActive.value;
};

const sideToggle = () => {
  isMenuShowen.value = !isMenuShowen.value;
};
</script>
