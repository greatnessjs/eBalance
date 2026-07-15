#!/usr/bin/env ruby
# One-time script to wire the SmsShareExtension target + App Group
# entitlements into EBalance.xcodeproj. Run once via:
#   ruby ios/add_share_extension.rb
# Safe to re-run (checks for an existing target before adding).
require 'xcodeproj'

project_path = File.join(__dir__, 'EBalance.xcodeproj')
project = Xcodeproj::Project.open(project_path)

main_target = project.targets.find { |t| t.name == 'EBalance' }
raise "Could not find main target 'EBalance'" unless main_target

# ---- 1. Main app: bundle id + entitlements ----
main_target.build_configurations.each do |config|
  config.build_settings['PRODUCT_BUNDLE_IDENTIFIER'] = 'com.ebalance'
  config.build_settings['CODE_SIGN_ENTITLEMENTS'] = 'EBalance/EBalance.entitlements'
end

# Add SharedSmsModule.h/.m to the main target if not already present
group = project.main_group.find_subpath('EBalance', true)
['SharedSmsModule.h', 'SharedSmsModule.m', 'EBalance.entitlements'].each do |filename|
  next if group.files.any? { |f| f.path == filename }
  file_ref = group.new_reference(filename)
  main_target.add_file_references([file_ref]) if filename.end_with?('.m')
end

# ---- 2. Share Extension target ----
existing = project.targets.find { |t| t.name == 'SmsShareExtension' }
if existing
  puts 'SmsShareExtension target already exists, skipping target creation.'
else
  ext_target = project.new_target(:app_extension, 'SmsShareExtension', :ios, '15.1')

  ext_group = project.main_group.new_group('SmsShareExtension', 'SmsShareExtension')
  swift_ref = ext_group.new_reference('ShareViewController.swift')
  plist_ref = ext_group.new_reference('Info.plist')
  entitlements_ref = ext_group.new_reference('SmsShareExtension.entitlements')

  ext_target.add_file_references([swift_ref])

  ext_target.build_configurations.each do |config|
    config.build_settings['INFOPLIST_FILE'] = 'SmsShareExtension/Info.plist'
    config.build_settings['CODE_SIGN_ENTITLEMENTS'] = 'SmsShareExtension/SmsShareExtension.entitlements'
    config.build_settings['PRODUCT_BUNDLE_IDENTIFIER'] = 'com.ebalance.SmsShareExtension'
    config.build_settings['PRODUCT_NAME'] = 'SmsShareExtension'
    config.build_settings['SWIFT_VERSION'] = '5.0'
    config.build_settings['TARGETED_DEVICE_FAMILY'] = '1,2'
    config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.1'
    config.build_settings['MARKETING_VERSION'] = '1.0'
    config.build_settings['CURRENT_PROJECT_VERSION'] = '1'
    config.build_settings['GENERATE_INFOPLIST_FILE'] = 'NO'
  end

  # Embed the extension into the main app target.
  main_target.add_dependency(ext_target)
  embed_phase = main_target.copy_files_build_phases.find { |p| p.symbol_dst_subfolder_spec == :plug_ins } ||
    main_target.new_copy_files_build_phase('Embed Foundation Extensions')
  embed_phase.symbol_dst_subfolder_spec = :plug_ins
  embed_build_file = embed_phase.add_file_reference(ext_target.product_reference)
  embed_build_file.settings = { 'ATTRIBUTES' => ['RemoveHeaderOnCopy'] }

  puts "Created target 'SmsShareExtension'."
end

project.save
puts 'Project saved.'
